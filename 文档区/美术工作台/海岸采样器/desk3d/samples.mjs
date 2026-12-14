import { Vector3, Quaternion } from 'three'

// Full patches make a second application deterministic even after editing a
// glowing pad, a metal part, or a textured preset by hand.
function finish(color, roughness, metalness, clearcoat, clearcoatRoughness, envMapIntensity, surface='stock', density=1, relief=0) {
 return {color, roughness, metalness, clearcoat, clearcoatRoughness, envMapIntensity,
  emissive:'#000000', emissiveIntensity:0, opacity:1, surface, density, relief}
}
const nickel=finish('#e5e4d9',.25,.94,.1,.19,1.15,'brushed',1,.045)
const chrome=finish('#dee7ec',.17,.98,.12,.14,1.2)
const gold=finish('#ffbc49',.22,.93,.24,.16,1.2)
const edge=finish('#ffdb80',.17,.95,.25,.13,1.24)
const maple=finish('#eca64b',.36,0,.47,.23,1,'wood',.8,.12)
const graphite=finish('#262133',.48,.06,.12,.4,.84,'grain',1.25,.065)
const litPad={...finish('#dfc8ff',.31,0,.4,.22,1),emissive:'#bd87ff',emissiveIntensity:.38}
const hide=finish('#ffdea0',.57,0,.07,.46,.85,'grain',.85,.16)

// Keys are Blender part stems, never material names. The silver binding and
// the gold inlay share an edge, and need distinct highlights at card scale.
const recipes = {
 'Drum skin':finish('#e4bc80',.48,0,.18,.38,.94,'grain',1.2,.085),
 'Drumstick':maple,
 'Hoop • brass':edge,
 'Hoop • chrome':chrome,
 'Membrane':finish('#fff3d9',.5,0,.11,.38,.9,'grain',1.35,.09),
 'Snare • lacquer':finish('#ee4524',.29,0,.73,.16,1.04),
 'Tension box':nickel,
 'Tie rod':chrome,
 'Wooden tip':finish('#ffd58e',.39,0,.4,.24,1,'wood',1,.07),
 'Conga • maple staves':finish('#e4832d',.38,0,.64,.23,1.02,'wood',.65,.18),
 'Stave seam':finish('#814325',.44,0,.22,.32,.94),
 'Bass • bridge':nickel,
 'Bass • ferrule':edge,
 'Bass • fret':nickel,
 'Bass • headstock':maple,
 'Bass • machine head':chrome,
 'Bass • maple':maple,
 'Bass • peg':nickel,
 'Bass • pickguard':finish('#fff4dd',.26,0,.58,.18,1),
 'Bass • pickup':graphite,
 'Bass • pot':edge,
 'Bass • rosewood':finish('#613325',.45,0,.26,.3,.9,'wood',.95,.16),
 'Bass • sculpted body':finish('#53d6ac',.31,0,.76,.16,1.04),
 'Bass • string':finish('#ffe3a3',.24,.88,.12,.18,1.2),
 'Synth • accidental':finish('#211e31',.29,0,.43,.2,.96),
 'Synth • enclosure':finish('#a17adc',.33,0,.55,.22,1,'grain',1.5,.035),
 'Synth • ivory':finish('#fff7e8',.23,0,.66,.15,1.02),
 'Synth • keybed':finish('#171428',.62,0,.04,.46,.77),
 'Synth • lower case':finish('#523477',.4,0,.28,.27,.96,'grain',1.35,.08),
 'Synth • pad':finish('#523773',.42,0,.16,.3,.94,'grain',1,.055),
 'Synth • vents':graphite,
 'Horn • stand':graphite,
 'Rim':edge,
 'Trumpet • bypass':finish('#f2a637',.26,.9,.27,.18,1.19),
 'Trumpet • cup':finish('#954219',.39,.81,.16,.23,.92),
 'Trumpet • finger button':finish('#ffefc4',.25,.08,.62,.16,1),
 'Trumpet • flare':finish('#ffc247',.19,.94,.34,.14,1.18),
 'Trumpet • inner reflection':finish('#e78f22',.27,.91,.22,.18,1.08),
 'Trumpet • leadpipe':gold,
 'Trumpet • mouthpiece':nickel,
 'Trumpet • rolled edge':edge,
 'Trumpet • valve':gold,
 'Trumpet • valve cap':edge,
 'Trumpet • valve stem':nickel
}
function stem(part) {
 return part.replace(/\.\d{3}$/,'').replace(/^Synth • ivory \d+$/,'Synth • ivory')
}
export function isInstrument(mesh) {
 const {part,groupId}=mesh.userData
 return !!part && (!groupId || /^08\.[1-5]$/.test(groupId)) && Object.hasOwn(recipes,stem(part))
}
export function sampleFinish(meshes) {
 const byPart={}
 for (const mesh of meshes) {
  if (!isInstrument(mesh)) continue
  const {part,groupId}=mesh.userData, key=stem(part)
  let patch=recipes[key]
  if (key==='Membrane' && groupId==='08.5') patch=hide
  if (key==='Synth • pad' && /\.00[45]$/.test(part)) patch=litPad
  byPart[part]={...patch}
 }
 return byPart
}

// Transform the complete relief in the cartridge frame, keeping its original
// contact plane and all part intersections. Coordinate system is Y up, +Z down
// the face. Values are relative to the unmodified GLB at weight 0.
const poses=[
 // width, height, depth, yaw (rad), dx, dz
 [1.095,.97,.955,0,0,-.015],
 [1.04,1.26,.93,0,-.015,.032],
 [1,1.34,.965,.04,0,.04],
 [1.02,.94,1.045,-.028,.035,.14],
 [1.065,.97,.948,0,.005,.005]
]
const pivot=new Vector3(0,.53,-.22), up=new Vector3(0,1,0)
export function polishInstrument(root,idx,weight=1) {
 if (!poses[idx]) return
 const [sx,sy,sz,yaw,dx,dz]=poses[idx], t=Math.max(0,Math.min(1,weight))
 const factor=new Vector3(1+(sx-1)*t,1+(sy-1)*t,1+(sz-1)*t)
 const turn=new Quaternion().setFromAxisAngle(up,yaw*t)
 const shift=new Vector3(dx*t,0,dz*t)
 root.traverse(mesh=>{
  if (!mesh.isMesh || !isInstrument(mesh)) return
  const {position,quaternion,scale,userData}=mesh
  // Arrays travel with Object3D.clone() so a preview cloned from an already
  // polished cartridge can still display the original with no accumulated drift.
  const bind=userData.sampleBind ??= [position.toArray(),quaternion.toArray(),scale.toArray()]
  position.fromArray(bind[0])
  quaternion.fromArray(bind[1])
  scale.fromArray(bind[2])
  if (t>0) {
   // Raise the playing surfaces about their roots, preserving recess depth.
   const key=stem(userData.part)
   if (key==='Synth • accidental' || key==='Synth • pad') {
    const foot=key==='Synth • accidental' ? .82 : .74
    position.y+=(position.y-foot)*.12*t
    scale.y*=1+.12*t
   }
   position.sub(pivot).multiply(factor).applyQuaternion(turn).add(pivot).add(shift)
   quaternion.premultiply(turn)
   scale.multiply(factor)
  }
  mesh.updateMatrix()
 })
 root.updateMatrixWorld(true)
}