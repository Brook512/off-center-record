import {
  DirectionalLight, HemisphereLight, Mesh, NeutralToneMapping, PCFSoftShadowMap,
  PlaneGeometry, PMREMGenerator, PointLight, ShadowMaterial, Vector3, MathUtils
} from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const palette = {
  sea: ['#478778','#2b655a','#123e39'],
  cream: ['#fffbee','#f3e9d7','#ddcbb2'],
  slate: ['#535f64','#38424a','#20282d']
};

export function paintBackdrop(canvas, type) {
  const { width:w, height:h } = canvas;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0,0,w,h);
  if (type === 'clear') return;
  const [a,b,c] = palette[type];
  ctx.save();
  ctx.scale(w, h);
  const shade = ctx.createRadialGradient(.4,.31,.05,.46,.4,.77);
  shade.addColorStop(0, a);
  shade.addColorStop(.52, b);
  shade.addColorStop(1, c);
  ctx.fillStyle = shade;
  ctx.fillRect(0,0,1,1);
  ctx.restore();
}

export function setupLighting(scene, renderer) {
  renderer.toneMapping = NeutralToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = false;
  const room = new RoomEnvironment();
  const pmrem = new PMREMGenerator(renderer);
  const env = pmrem.fromScene(room, .04);
  scene.environment = env.texture;
  room.dispose();
  pmrem.dispose();

  const sky = new HemisphereLight(0xfff5e0, 0xe7f8f6, .4);
  const key = new DirectionalLight(0xffedd2, 2.45);
  const rim = new DirectionalLight(0xdcf5ff, 1.2);
  const lamp = new PointLight(0xffb349, .4, 1.25, 2);
  lamp.position.set(-1.762,1.522,.123);
  lamp.visible = false;
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  const floor = new Mesh(new PlaneGeometry(1, 1), new ShadowMaterial({ color: 0x081f19, opacity:.32 }));
  floor.rotation.x = -Math.PI * .5;
  floor.receiveShadow = true;
  floor.visible = false;
  scene.add(key, key.target, rim, rim.target, sky, floor, lamp);

  let radius = 1, angle = 0, showFloor = false;
  const center = new Vector3();
  function aim() {
    key.position.set(Math.sin(angle) * 1.95, 2.65, Math.cos(angle) * 1.95).multiplyScalar(radius).add(center);
    renderer.shadowMap.needsUpdate = true;
  }
  function frameShadow(part, room) {
    const { bounds } = part;
    radius = Math.max(.00001, bounds.getSize(new Vector3()).length() * .53);
    bounds.getCenter(center);
    key.target.position.copy(center);
    rim.target.position.copy(center);
    rim.position.set(1.3, .8, -1.8).multiplyScalar(radius).add(center);
    const sc = key.shadow.camera;
    Object.assign(sc, { left:-radius, right:radius, top:radius, bottom:-radius, near:radius, far:radius*6 });
    sc.updateProjectionMatrix();
    key.shadow.bias = -.00014;
    key.shadow.normalBias = radius * .0015;
    showFloor = !room;
    lamp.visible = room;
    floor.position.copy(center);
    floor.position.y = bounds.min.y - radius * .00045;
    floor.scale.setScalar(radius * 4);
    aim();
  }
  function adjust(ev, azimuth, environment) {
    renderer.toneMappingExposure = 2 ** ev;
    scene.environmentIntensity = environment * .01;
    sky.intensity = environment * .005;
    const next = MathUtils.degToRad(azimuth);
    if (next !== angle) { angle = next; aim(); }
  }
  function update(camera, clear) {
    floor.visible = showFloor && !clear && camera.position.y > floor.position.y;
  }
  return { frameShadow, adjust, update };
}
