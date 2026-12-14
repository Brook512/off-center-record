// Non-visual verification, using the actual GLBs and the bundled camera math.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build, three } from './build.mjs';
import { models } from './catalog.mjs';
import { unpack } from './payload.mjs';
import { checkGLB } from './pack.mjs';

const { GLTFLoader } = await import(pathToFileURL(join(three, 'examples/jsm/loaders/GLTFLoader.js')));
const { PerspectiveCamera, Vector3 } = await import(pathToFileURL(join(three, 'build/three.module.js')));
const bundle = await build('geometry.mjs','check.virtual.js',{write:false, format:'esm'});
const { indexModel, disposeModel, frame, orbitFrame, fitDepth, roomPose } = await import('data:text/javascript;base64,' +
  Buffer.from(bundle.outputFiles[0].contents).toString('base64'));

// Node has no image decoder. Load the actual embedded images through the loader,
// check they're non-empty and leave their color and rendering to the browser.
globalThis.self = globalThis;
let images = 0;
globalThis.createImageBitmap = async blob => {
  assert.ok(blob.size > 0);
  ++images;
  return { width:1, height:1 };
};

function checkFit(part, dir, aspect, pose) {
  const { position, target } = pose || frame(part, new Vector3(...dir), aspect, 28, .91, .78);
  const camera = new PerspectiveCamera(28, aspect, .000001, 1e7);
  camera.position.copy(position);
  camera.lookAt(target);
  camera.updateMatrixWorld(true);
  fitDepth(camera,part,target);
  const p = new Vector3();
  let x = 0, y = 0;
  for (const { bounds: { min, max } } of part.meshes) {
    for (let i = 0; i < 8; ++i) {
      p.set((i&1) ? min.x:max.x, (i&2) ? min.y:max.y, (i&4) ? min.z:max.z).project(camera);
      assert.ok(Math.abs(p.z) < 1, part.name + ' clipping the depth range');
      x = Math.max(x,Math.abs(p.x));
      y = Math.max(y,Math.abs(p.y));
    }
  }
  assert.ok(x < .9101 && y < .7801, part.name + ' crops at ' + aspect + ' (' + x + ',' + y + ')');
}

const ids = process.argv.length > 2 ? process.argv.slice(2) : Object.keys(models);
for (const id of ids) {
  assert.ok(Object.hasOwn(models,id));
  const bytes = readFileSync(new URL(models[id].file,import.meta.url));
  const json = checkGLB(bytes);
  let received;
  globalThis.coastModel = (name,size,data) => {
    assert.equal(name,id);
    received = unpack(size,data);
  };
  await import('./data/' + id + '.js');
  delete globalThis.coastModel;
  const glb = await received;
  assert.ok(bytes.equals(Buffer.from(glb)), 'Mismatch between ' + id + '.glb and its packed data');
  images = 0;
  const { scene } = await new GLTFLoader().parseAsync(glb,'');
  const model = indexModel(scene);
  assert.ok(model.mesh.length > 0 && model.group.length > 0);
  assert.equal(model.whole.triangles,model.mesh.reduce((sum,m) => sum + m.triangles,0));
  assert.equal(images, json.images?.length || 0);
  for (const direction of [models[id].view,[0,1,.00001],[1,0,0],[0,0,1],[-1,-2,3]]) {
    for (const aspect of [.78,1.25,16/9,2.2]) checkFit(model.whole,direction,aspect);
  }
  for (const row of model.group) checkFit(row, [1,3,1], 16/9);
  for (const dir of [models[id].view,[0,1,.00001],[1,0,0],[.3,-.8,-.2]]) {
    const orbit = orbitFrame(model.whole,new Vector3(...dir),16/9,28,.91,.78);
    const axis = new Vector3(0,1,0);
    for (let i = 0; i < 36; ++i) {
      checkFit(model.whole,dir,16/9,orbit);
      orbit.position.sub(orbit.target).applyAxisAngle(axis, Math.PI/18).add(orbit.target);
    }
  }
  const expected = { sampler:['Cart_3'], turntable:['Platter'], pedals:['Drive'], studio:['Desk'], band:['Drums','Bass','Keys'] };
  for (const name of expected[id]) assert.ok(model.group.some(g => g.name === name), 'Missing group ' + name);
  const pose = models[id].target ? roomPose(models[id],16/9) : frame(model.whole,new Vector3(...models[id].view),16/9,28,.91,.78);
  const camera = new PerspectiveCamera(pose.fov || 28,16/9);
  camera.position.copy(pose.position);
  camera.lookAt(pose.target);
  fitDepth(camera,model.whole,pose.target);
  console.log(id + ' camera depth',camera.near.toFixed(4),camera.far.toFixed(4),'ratio '+(camera.far/camera.near).toFixed(1));
  assert.ok(camera.far / camera.near < 500);
  console.log(id + ' OK', model.mesh.length, 'meshes,', model.group.length, 'groups,', model.whole.triangles, 'triangles,', images, 'images.');
  disposeModel(scene);
}
