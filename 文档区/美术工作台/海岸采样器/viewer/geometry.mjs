import { Box3, MathUtils, Vector3 } from 'three';
import { groups } from './catalog.mjs';

const keys = Object.keys(groups);
function entry(object, index) {
  const name = object.userData.name || object.name || ('Mesh ' + (index + 1));
  return {
    object, name, label: Object.hasOwn(groups, name) ? groups[name] : name,
    rank: keys.indexOf(name), bounds: new Box3(), meshes: [], triangles: 0
  };
}

// Keep picking independent of the exported model hierarchy. A mesh may be in
// several named groups, e.g. both a record and the platter that carries it.
export function indexModel(root) {
  root.updateMatrixWorld(true);
  const leaves = [], parents = [], singles = [], lookup = new Map();
  const whole = entry(root, 0);
  function visit(obj, parent) {
    const row = entry(obj, leaves.length);
    const isGroup = row.rank >= 0 && obj !== root && !(obj.parent === root && root.children.length === 1);
    if (isGroup) { row.parent = parent; parents.push(row); parent = row; }
    if (obj.isMesh) {
      const geo = obj.geometry;
      geo.computeBoundingBox();
      row.bounds.copy(geo.boundingBox).applyMatrix4(obj.matrixWorld);
      row.triangles = Math.floor((geo.index || geo.attributes.position).count / 3);
      row.meshes.push(row);
      row.group = parent || row;
      row.detail = obj.material.name ? row.group.label + ' · ' + obj.material.name : row.label;
      if (!parent) singles.push(row);
      leaves.push(row);
      lookup.set(obj, row);
      for (let p = isGroup ? row.parent : parent; p; p = p.parent) {
        p.bounds.union(row.bounds);
        p.triangles += row.triangles;
        p.meshes.push(row);
      }
      whole.bounds.union(row.bounds);
      whole.triangles += row.triangles;
      whole.meshes.push(row);
    }
    for (const child of obj.children) visit(child, parent);
  }
  visit(root, null);
  if (!leaves.length) throw new Error('模型没有可见网格。');
  parents.sort((a,b) => a.rank - b.rank);
  return { root, whole, mesh: leaves, group: [...parents.filter(p => p.meshes.length), ...singles], lookup };
}

export function disposeModel(root) {
  const resources = new Set();
  root.traverse(obj => {
    if (obj.geometry) resources.add(obj.geometry);
    for (const mat of [].concat(obj.material || [])) {
      resources.add(mat);
      for (const v of Object.values(mat)) if (v?.isTexture) resources.add(v);
    }
    obj.skeleton?.dispose();
  });
  for (const resource of resources) {
    if (resource.isTexture) resource.source?.data?.close?.();
    resource.dispose();
  }
}

export function frame(part, direction, aspect, fov, safeX, safeY) {
  // Solve the perspective limits for *each* mesh, rather than fitting a sphere
  // around the full model. This centers very flat and off-axis objects well.
  const center = part.bounds.getCenter(new Vector3());
  const z = direction.clone().normalize();
  if (Math.abs(z.y) === 1) z.z = 1e-5;
  z.normalize();
  const x = new Vector3().crossVectors(new Vector3(0,1,0), z).normalize();
  const y = new Vector3().crossVectors(z, x);
  const tan = Math.tan(MathUtils.degToRad(fov * .5));
  const tx = tan * aspect * safeX, ty = tan * safeY;
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity, near = 0;
  const v = new Vector3();
  for (const { bounds: { min, max } } of part.meshes) {
    for (let i = 0; i < 8; i++) {
      v.set((i & 1) ? max.x : min.x, (i & 2) ? max.y : min.y, (i & 4) ? max.z : min.z).sub(center);
      const a = v.dot(x), b = v.dot(y), d = v.dot(z);
      near = Math.max(near, d);
      minX = Math.min(minX, a - d * tx);
      maxX = Math.max(maxX, a + d * tx);
      minY = Math.min(minY, b - d * ty);
      maxY = Math.max(maxY, b + d * ty);
    }
  }
  const distance = Math.max(1e-4, near * 1.05, (maxX-minX)/(2*tx), (maxY-minY)/(2*ty));
  const target = center.addScaledVector(x, (maxX + minX) * .5).addScaledVector(y, (maxY + minY) * .5);
  return { target, position: target.clone().addScaledVector(z, distance) };
}

export function roomPose(model, aspect) {
  const target = new Vector3(...model.target);
  const position = new Vector3(...model.view);
  const fov = MathUtils.radToDeg(Math.atan(Math.tan(MathUtils.degToRad(model.hfov / 2)) / Math.min(16/9, aspect))) * 2;
  return { target, position, fov };
}

// Very thin printed parts share a small fraction of the overall body depth.
// Fit the view frustum to the current visible set on every camera movement,
// so distant views keep precision and close inspection can still move inside.
const eyeDirection = new Vector3();
const dimensions = new Vector3();
export function fitDepth(camera, part, target) {
  const axis = camera.getWorldDirection(eyeDirection);
  const eye = camera.position.dot(axis);
  const { min, max } = part.bounds;
  const a = min.x * axis.x, b = max.x * axis.x;
  const c = min.y * axis.y, d = max.y * axis.y;
  const e = min.z * axis.z, f = max.z * axis.z;
  const first = Math.min(a,b) + Math.min(c,d) + Math.min(e,f) - eye;
  const last = Math.max(a,b) + Math.max(c,d) + Math.max(e,f) - eye;
  const distance = camera.position.distanceTo(target);
  const span = part.bounds.getSize(dimensions).length();
  camera.near = Math.max(1e-6, distance * .015, first * .65);
  camera.far = Math.max(camera.near * 2, distance * 1.2, last + span * 1.3);
  camera.updateProjectionMatrix();
}

// Maximize projected width and height over one full revolution around the Y
// axis. This keeps the long side of a pedalboard in frame even at a quarter turn.
export function orbitFrame(part, direction, aspect, fov, safeX, safeY) {
  const target = part.bounds.getCenter(new Vector3());
  const axis = direction.clone().normalize();
  const c = axis.y, s = Math.hypot(axis.x, axis.z);
  const t = Math.tan(MathUtils.degToRad(fov / 2));
  const tx = t * safeX * aspect, ty = t * safeY;
  let distance = .0001;
  for (const { bounds: { min, max } } of part.meshes) {
    const radius = Math.hypot(
      Math.max(target.x - min.x, max.x - target.x),
      Math.max(target.z - min.z, max.z - target.z)
    );
    for (const h of [min.y - target.y, max.y - target.y]) {
      distance = Math.max(distance,
        c * h + radius * Math.hypot(s, 1/tx),
        (c + s/ty) * h + radius * Math.abs(s - c/ty),
        (c - s/ty) * h + radius * Math.abs(s + c/ty));
    }
  }
  return { target, position: target.clone().addScaledVector(axis, distance) };
}
