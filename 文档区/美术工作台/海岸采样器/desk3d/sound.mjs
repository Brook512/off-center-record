// All synthesis runs on the audio clock, independently of the WebGL frame rate.
// This self-contained factory is also used in the fallback for older offline browsers.
function engine(rate, send) {
  const unit = 60 * rate, pi2 = Math.PI * 2, step = 1 / rate
  const waveform = new Float32Array(512)
  const left = new Float32Array(rate), right = new Float32Array(rate)
  let session, settings, score, phase, notes, timeSinceReport, playing = false
  let recording = false, pcm, used, seed, oldNoise, pos, clock, power, meter
  let previousL = 0, previousR = 0, transition = 1, volume = 0
  const transitionSamples = Math.max(16, Math.round(rate * .008))

  function startVoices(ids, lead) {
    const j = Math.floor(phase / unit) % 16, k = j % 4
    const bar = Math.floor(j / 4), beat = 60 / settings.bpm
    const remaining = (1 - phase % unit / unit) * beat
    function note(id, m, strength, length, pan) {
      const seconds = Math.min(remaining + (length - 1) * beat, length * beat)
      if (seconds <= .025) return
      const freq = 440 * Math.pow(2, (m - 69) / 12)
      const t = id === 0 || id === 4
      const duration = t ? Math.min(seconds, .255) : seconds
      // Left and right are constant-power, with all instruments near centre.
      notes.push({
        id, angle: 0, delta: freq * pi2 * step, age: 0,
        length: Math.round(duration * rate), attack: 1 / ((t ? .002 : id === 3 ? .032 : .009) * rate),
        release: 1 / Math.min(duration * rate * .5, .075 * rate),
        amp: strength, decay: Math.exp(-step * (t ? 17 : id === 3 ? .9 : id === 1 ? 2.1 : 2.9)),
        left: Math.sqrt(1 - pan), right: Math.sqrt(1 + pan),
        bend: 1, fall: Math.exp(-step * (t ? 44 : 10)), hit: k,
      })
    }
    if (lead && score.tune[j] != null) note(-1, score.tune[j], k ? .19 : .223, .94, -.04)
    for (const id of ids) {
      const part = score.voices[id]
      if (!part || part.midi[k] == null) continue
      const key = part.midi[k] + (id === 0 || id === 4 ? 0 : score.offset[bar])
      const duration = part.dur[k]
      if (id === 0) note(0, k === 0 ? 33 : 49, [.38, 0, .254, .178][k], duration, .015)
      if (id === 1) note(1, key, .237, duration, .01)
      if (id === 2) note(2, key - (bar === 1 && part.midi[k] === 64 ? 1 : 0), .16, duration, .26)
      if (id === 3) {
        note(3, key, .058, duration, -.31)
        note(3, key + 5, .046, duration, -.15)
        note(3, key + (bar === 1 ? 8 : 9), .036, duration, -.24)
      }
      if (id === 4) note(4, key - 8, .24, duration, k === 1 ? -.36 : .34)
    }
  }

  function capture() {
    if (!used) return
    const block = used === pcm.length ? pcm : pcm.slice(0, used)
    send({ id: session, block }, [block.buffer])
    used = 0
    pcm = null
  }

  function msg(data) {
    if (data.type === 'start') {
      session = data.id
      settings = data.settings
      score = data.score
      phase = data.pos * unit
      notes = []
      playing = true
      recording = data.record
      volume = 0
      pcm = null
      seed = 8981
      oldNoise = clock = used = pos = meter = power = timeSinceReport = 0
      left.fill(0)
      right.fill(0)
      waveform.fill(0)
      startVoices(settings.ids, true)
      return
    }
    if (data.id !== session || !playing) return
    if (data.type === 'stop') {
      playing = false
      recording = false
      transition = transitionSamples
      notes = []
      pcm = null
      return
    }
    if (data.type === 'settings') {
      const oldIds = settings.ids
      settings = data.settings
      // Release unplugged voices without cutting a waveform mid-cycle.
      for (const n of notes) {
        if (n.id >= 0 && !settings.ids.includes(n.id)) {
          n.length = Math.min(n.length, n.age + transitionSamples)
          n.release = 1 / transitionSamples
        }
      }
      startVoices(settings.ids.filter(id => !oldIds.includes(id)), false)
    }
  }

  function process(outL, outR, frameTime) {
    const n = outL.length
    if (!playing) {
      if (transition > 0) for (let i = 0; i < n && transition > 0; i++) {
        const fade = --transition / transitionSamples
        outL[i] = previousL * fade
        outR[i] = previousR * fade
      }
      return
    }
    const { bpm, loop, fx, gain } = settings
    const [delay, reverb, compress, drive] = fx
    const delaySamples = Math.min(rate - 1, Math.round(unit / bpm * .75))
    const tapA = Math.round(rate * .051), tapB = Math.round(rate * .097)
    const end = recording || !loop
    for (let i = 0; i < n; i++) {
      let l = 0, r = 0
      seed = (Math.imul(1664525, seed) + 1013904223) | 0
      const noise = seed / 2147483648
      for (let j = notes.length - 1; j >= 0; j--) {
        const o = notes[j]
        if (o.age >= o.length) {
          notes[j] = notes[notes.length - 1]
          notes.pop()
          continue
        }
        const a = o.angle, env = Math.min(1, o.age * o.attack, (o.length - o.age) * o.release) * o.amp
        let v
        switch (o.id) {
          case -1: // Warm mallet melody
            v = Math.sin(a + .34 * o.bend * Math.sin(a * 2.001)) + .15 * Math.sin(a * 2)
            break
          case 0: // Low kick, brushed snare, ghost stroke
            v = o.hit === 0
              ? Math.sin(a) + .09 * o.bend * noise
              : .53 * Math.sin(a) + .74 * noise - .15 * oldNoise
            break
          case 1:
            v = .9 * Math.sin(a) + .21 * Math.sin(2 * a) + .13 * o.bend * Math.sin(3 * a)
            break
          case 2: // Electric piano tine
            v = Math.sin(a + (.18 + .68 * o.bend) * Math.sin(3.002 * a)) + .14 * Math.sin(2 * a)
            break
          case 3:
            v = Math.sin(a) + .46 * Math.sin(2 * a) + .27 * Math.sin(3 * a) + .13 * Math.sin(4 * a)
            break
          default:
            v = Math.sin(a) + .34 * Math.sin(a * 1.57) + .2 * o.bend * noise
        }
        o.angle += o.delta * (1 + (o.id === 0 ? 1.8 : o.id === 4 ? .44 : .001) * o.bend)
        o.age++
        o.amp *= o.decay
        o.bend *= o.fall
        l += env * v * o.left
        r += env * v * o.right
      }
      oldNoise = noise
      const dl = (pos + rate - delaySamples) % rate, ta = (pos + rate - tapA) % rate, tb = (pos + rate - tapB) % rate
      const wetL = (delay ? .33 * right[dl] : 0) + (reverb ? .16 * left[ta] + .137 * right[tb] : 0)
      const wetR = (delay ? .33 * left[dl] : 0) + (reverb ? .16 * right[tb] + .137 * left[ta] : 0)
      left[pos] = l + wetL
      right[pos] = r + wetR
      pos = (pos + 1) % rate
      volume += (gain - volume) * (step * 150)
      const amp = volume * (end ? Math.max(0, Math.min(1, (unit * 16 - phase) / bpm / (rate * .017))) : 1)
      const strength = drive ? 5 : compress ? 2.65 : 1.45
      const ceiling = drive ? .48 : compress ? .71 : .92
      previousL = outL[i] = amp * ceiling * Math.tanh((l + wetL) * strength)
      previousR = outR[i] = amp * ceiling * Math.tanh((r + wetR) * strength)
      power += (previousL * previousL + previousR * previousR) * .5
      waveform[clock++ % 512] = Math.max(-1, Math.min(1, (previousL + previousR) * 2.6))
      if (recording) {
        if (!pcm) pcm = new Int16Array(16384)
        pcm[used++] = Math.round(previousL * 32767)
        pcm[used++] = Math.round(previousR * 32767)
        if (used === pcm.length) capture()
      }
      const beat = Math.floor(phase / unit)
      phase += bpm
      if (phase >= 16 * unit) {
        if (end) {
          if (recording) capture()
          playing = false
          send({ id: session, finished: true, recorded: recording })
          return
        }
        phase -= 16 * unit
      }
      if (beat !== Math.floor(phase / unit)) startVoices(settings.ids, true)
    }
    timeSinceReport += n
    if (timeSinceReport >= rate / 40) {
      const raw = Math.min(1, Math.sqrt(power / timeSinceReport) * 4.35)
      meter += (raw - meter) * (raw > meter ? .9 : .28)
      const wave = new Float32Array(512)
      const offset = clock % 512
      wave.set(waveform.subarray(offset))
      wave.set(waveform.subarray(0, offset), 512 - offset)
      send({ id: session, beat: phase / unit, wave, meter, time: frameTime + n / rate }, [wave.buffer])
      power = timeSinceReport = 0
    }
  }
  return { msg, process }
}

// RIFF PCM stores exactly the stereo frames sent to the output. No input device is opened.
function wav(blocks, rate) {
  const len = blocks.reduce((sum, block) => sum + block.byteLength, 0)
  const raw = new ArrayBuffer(44), header = new DataView(raw)
  const str = (at, text) => [...text].forEach((ch, j) => header.setUint8(at + j, ch.charCodeAt(0)))
  str(0, 'RIFF')
  header.setUint32(4, len + 36, true)
  str(8, 'WAVEfmt ')
  header.setUint32(16, 16, true)
  header.setUint16(20, 1, true)
  header.setUint16(22, 2, true)
  header.setUint32(24, rate, true)
  header.setUint32(28, rate * 4, true)
  header.setUint16(32, 4, true)
  header.setUint16(34, 16, true)
  str(36, 'data')
  header.setUint32(40, len, true)
  return new Blob([raw, ...blocks], { type: 'audio/wav' })
}

export function createSound(s, onEnd = () => {}) {
  const { voices, tune, offset } = globalThis.Coast
  const score = { voices, tune, offset }
  let audio, node, post, mounting, ticket = 0, session = 0, timer, active = false
  let params, position, level = 0, pending = [], take = null, title, destroyed = false
  const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, Number(x) || 0))

  function receive(msg) {
    if (!active || msg.id !== session) return
    if (msg.block) { pending.push(msg.block); return }
    if (msg.finished) {
      if (msg.recorded && pending.length) take = { blob: wav(pending, audio.sampleRate), title }
      pending = []
      active = false
      clearInterval(timer)
      s.playing = s.recording = false
      s.wave = null
      s.pos = level = 0
      onEnd(msg.recorded)
      return
    }
    position = msg
    s.wave = msg.wave
    s.pos = msg.beat
    level = msg.meter
  }

  async function mount() {
    const rate = audio.sampleRate
    if (audio.audioWorklet && globalThis.AudioWorkletNode) {
      const src = `const make = (${engine.toString()});
class CoastProcessor extends AudioWorkletProcessor {
 constructor() {
  super()
  this.engine = make(sampleRate, (data, transfer = []) => this.port.postMessage(data, transfer))
  this.port.onmessage = e => this.engine.msg(e.data)
 }
 process(_, outputs) {
  this.engine.process(outputs[0][0], outputs[0][1], currentTime)
  return true
 }
}
registerProcessor('coast-engine', CoastProcessor)`
      // A data URL also works when Chromium loads the workbench from a file URL.
      const url = 'data:text/javascript;charset=utf-8,' + encodeURIComponent(src)
      try {
        await audio.audioWorklet.addModule(url)
        if (destroyed) return
        node = new AudioWorkletNode(audio, 'coast-engine', {
          numberOfInputs: 0, numberOfOutputs: 1, outputChannelCount: [2]
        })
        node.port.onmessage = e => receive(e.data)
        post = data => node.port.postMessage(data)
      } catch (e) {
        if (!audio.createScriptProcessor) throw e
      }
    }
    if (!node && !destroyed) {
      const synth = engine(rate, receive)
      node = audio.createScriptProcessor(2048, 0, 2)
      node.onaudioprocess = e => synth.process(e.outputBuffer.getChannelData(0), e.outputBuffer.getChannelData(1), e.playbackTime)
      post = data => synth.msg(data)
    }
    if (!destroyed) node.connect(audio.destination)
  }

  function settings() {
    const ids = s.slots.filter(i => voices[i]).slice(0, 3)
    if (!s.recording && voices[s.hover] && !ids.includes(s.hover) && ids.length < 3) ids.push(s.hover)
    return {
      ids, bpm: clamp(s.bpm, 40, 260), gain: clamp(s.volume, 0, 1), loop: !!s.loop,
      fx: [0,1,2,3].map(i => !!s.selectedFx?.includes(i))
    }
  }

  function update() {
    if (!active) return
    const current = settings(), name = JSON.stringify(current)
    if (params === name) return
    params = name
    post({ id: session, type:'settings', settings: current })
  }

  function begin(record, pos) {
    const id = ++session
    s.playing = active = true
    s.recording = record
    if (record) s.hover = -1
    title = (String(s.title || '海岸公路') + '-第' + s.section + '段').replace(/[\\/:*?"<>|]/g, '-')
    const start = settings()
    params = JSON.stringify(start)
    position = { beat: pos, time: audio.currentTime }
    s.pos = pos
    pending = []
    s.wave = null
    level = 0
    post({ id, type:'start', pos, score, record, settings:start })
    clearInterval(timer)
    timer = setInterval(update, 40)
  }

  async function play(record = false) {
    if (destroyed) return
    const intent = ++ticket
    if (!audio) audio = new AudioContext({latencyHint:'interactive'})
    if (audio.state !== 'running') await audio.resume()
    if (!node) {
      if (!mounting) mounting = mount().finally(() => { mounting = null })
      await mounting
    }
    if (intent !== ticket || destroyed) return
    begin(!!record, record || s.pos >= 15.999 ? 0 : clamp(s.pos, 0, 15.999))
  }

  function stop() {
    ticket++
    if (active) post({ id: session, type:'stop' })
    clearInterval(timer)
    s.playing = s.recording = active = false
    level = 0
    s.wave = null
    pending = []
  }

  function seek(pos) {
    if (s.recording) return
    s.pos = clamp(pos, 0, 15.999)
    if (active) begin(false, s.pos)
  }

  function tick() {
    if (!active) return 0
    update()
    const delta = clamp(audio.currentTime - position.time, 0, .05) * clamp(s.bpm, 40, 260) / 60
    const beat = position.beat + delta
    s.pos = s.loop && !s.recording ? beat % 16 : Math.min(15.999, beat)
    return level
  }

  function download() {
    if (!take) return false
    const url = URL.createObjectURL(take.blob)
    const a = document.createElement('a')
    a.href = url
    a.download = take.title + '.wav'
    a.click()
    setTimeout(() => URL.revokeObjectURL(url), 30000)
    return true
  }

  function dispose() {
    destroyed = true
    stop()
    node?.disconnect()
    node?.port?.close()
    audio?.close()
    take = null
  }
  return { play, stop, seek, tick, dispose, download, hasTake: () => !!take }
}
