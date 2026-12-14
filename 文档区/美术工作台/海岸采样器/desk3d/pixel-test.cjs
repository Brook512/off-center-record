// Offline regression for the sampler's live WebGL pixel pass.
// Node 22 + playwright-core. Set CHROME_PATH if Chrome is installed elsewhere.
const { chromium } = require('playwright-core')
const assert = require('node:assert/strict')
const { createHash } = require('node:crypto')
const { readFile } = require('node:fs/promises')
const path = require('node:path')
const { pathToFileURL } = require('node:url')

const entry = pathToFileURL(path.join(__dirname, 'index.html')).href

async function test(browser) {
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, acceptDownloads: true })
  const errors = []
  page.setDefaultTimeout(45000)
  page.on('pageerror', e => errors.push(e.message))
  page.on('console', m => {
    if (m.type() === 'error' || /GL_INVALID|GLSL.*error|shader error/i.test(m.text())) {
      errors.push(m.text().slice(0, 1200))
    }
  })
  const $ = selector => page.locator(selector)
  const click = selector => $(selector).click()
  const preset = name => click('[data-px="' + name + '"]')
  const field = name => '[data-param="' + name + '"]'
  const settle = () => page.evaluate(() => new Promise(resolve => {
    requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(() => resolve())))
  }))
  const change = async (selector, value) => {
    const slider = $(selector)
    assert(await slider.isVisible(), 'hidden control: ' + selector)
    await slider.evaluate((input, newValue) => {
      input.value = newValue
      for (const event of ['input', 'change']) input.dispatchEvent(new Event(event, { bubbles: true }))
    }, value)
    await settle()
    return Number(await slider.inputValue())
  }
  async function download(button) {
    const [item] = await Promise.all([page.waitForEvent('download'), click(button)])
    const bytes = await readFile(await item.path())
    await item.delete()
    return bytes
  }
  const save = async () => JSON.parse((await download('#save')).toString('utf8'))
  async function png() {
    const bytes = await download('#export')
    assert.equal(bytes.subarray(0, 8).toString('hex'), '89504e470d0a1a0a')
    assert.equal(bytes.readUInt32BE(16), 1920)
    assert.equal(bytes.readUInt32BE(20), 1080)
    return createHash('sha256').update(bytes).digest('hex')
  }
  async function open(url) {
    await page.goto(url)
    await $('#loader').waitFor({ state: 'hidden' })
    await settle()
    assert.deepEqual(errors, [])
  }
  try {
    await open(entry + '#pixel')
    assert.equal(await $('[data-tab="look"]').getAttribute('aria-current'), 'true')
    assert(await $('#look').isVisible())
    assert(await $('#px-cut').isHidden())
    const original = await save()
    assert.equal(original.settings.pixelSize, 4)
    const canvas = $('#frame canvas')

    // Compare actual frame-buffer pixels, excluding the HTML overlay and the moving divider.
    const probe = await canvas.evaluateHandle(source => {
      const copy = document.createElement('canvas')
      copy.width = source.width
      copy.height = source.height
      const ctx = copy.getContext('2d', { willReadFrequently: true })
      const samples = new Map()
      return ({ id, compare }) => {
        ctx.drawImage(source, 0, 0)
        const frame = ctx.getImageData(0, 0, copy.width, copy.height).data
        const ref = samples.get(compare)
        let low = 255, high = 0, changed = 0
        for (let i = 0; i < frame.length; i += 4) {
          low = Math.min(low, frame[i + 1])
          high = Math.max(high, frame[i + 1])
          if (ref && (frame[i] !== ref[i] || frame[i + 1] !== ref[i + 1] || frame[i + 2] !== ref[i + 2])) changed++
        }
        if (id) samples.set(id, frame)
        return { contrast: high - low, difference: changed / (frame.length / 4) }
      }
    })
    async function sample(id, compare, threshold = 0) {
      await settle()
      assert.deepEqual(errors, [])
      const stats = await probe.evaluate((read, args) => read(args), { id, compare })
      assert(stats.contrast > 60, id + ' produced a blank canvas')
      if (compare) {
        console.log(id, 'vs', compare, (100 * stats.difference).toFixed(3) + '% changed')
        assert(stats.difference > threshold, id + ' did not visibly change the frame')
      }
    }

    const exports = new Set()
    for (const [name, size] of Object.entries({ off: 1, soft: 2, retro: 6, arcade: 4 })) {
      await preset(name)
      await sample(name, name === 'off' ? null : 'off', .01)
      const data = await save()
      assert.equal(data.settings.pixelSize, size, name)
      assert.deepEqual(data.pose, original.pose)
      assert.deepEqual(data.session, original.session)
      exports.add(await png())
    }
    assert.equal(exports.size, 4, 'preset exports must produce four different 1920×1080 PNGs')
    console.log('OK · 4 pixel presets / 1920×1080')

    await click('#px-compare')
    const cut = 'input#px-cut, #px-cut input[type="range"]'
    await $(cut).waitFor()
    const [min, max] = await $(cut).evaluate(el => [Number(el.min || 0), Number(el.max || 100)])
    await change(cut, min + .25 * (max - min))
    await sample('split25')
    await change(cut, min + .75 * (max - min))
    await sample('split75', 'split25', .005)
    await click('#px-compare')
    assert(await $('#px-cut').isHidden())

    const selected = {}
    for (const name of ['pixelDither', 'pixelProtect']) {
      assert.equal(await change(field(name), 0), 0)
      await sample(name + '0')
      assert.equal(await change(field(name), 1), 1)
      await sample(name + '1', name + '0')
      selected[name] = await change(field(name), name === 'pixelDither' ? .35 : .6)
    }
    const custom = await save()
    for (const [name, value] of Object.entries(selected)) assert.equal(custom.settings[name], value)
    await preset('off')
    await $('#file').setInputFiles({
      name: 'pixel-roundtrip.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(custom))
    })
    await $('#toast').filter({ hasText: '已载入' }).waitFor()
    await settle()
    assert.deepEqual((await save()).settings, custom.settings)
    for (const [name, value] of Object.entries(selected)) assert.equal(Number(await $(field(name)).inputValue()), value)
    console.log('OK · comparison / dither / protection / JSON round trip')

    await click('[data-view="desk"]')
    await sample('desk', 'arcade', .1)
    assert.notEqual((await save()).pose.pitch, original.pose.pitch)
    await click('[data-view="front"]')
    await click('[data-tab="jam"]')
    await click('#cards .voice[aria-label="分解"]')
    assert.equal(await $('#trackCount').textContent(), '3 / 3')
    const played = await save()
    assert.deepEqual(played.session.slots, [0, 1, 2])
    assert.equal(played.settings.pixelSize, 4)
    await probe.dispose()
    await page.goto('about:blank') // Changing just the fragment would keep the old instance.
    await open(entry)
    assert.equal((await save()).settings.pixelSize, 1)
    assert.deepEqual(errors, [])
    console.log('OK · camera / card interaction / unfiltered default / WebGL')
  } finally {
    if (errors.length) console.error(errors.join('\n'))
    await page.close()
  }
}

;(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    headless: true, args: ['--mute-audio', '--enable-unsafe-swiftshader']
  })
  try { await test(browser) } finally { await browser.close() }
})().catch(error => { console.error(error); process.exitCode = 1 })
