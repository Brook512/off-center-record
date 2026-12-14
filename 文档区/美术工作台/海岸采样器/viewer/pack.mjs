// Run "node pack.mjs" for all models, or "node pack.mjs sampler studio".
import { mkdirSync, readFileSync, writeFileSync, renameSync, appendFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';
import { models } from './catalog.mjs';

export function checkGLB(bytes) {
  if (bytes.length < 20 || bytes.toString('ascii', 0, 4) !== 'glTF' ||
      bytes.readUInt32LE(4) !== 2 || bytes.readUInt32LE(8) !== bytes.length ||
      bytes.toString('ascii', 16, 20) !== 'JSON') {
    throw new Error('Expected a complete GLB 2.0 file');
  }
  const json = JSON.parse(bytes.toString('utf8', 20, 20 + bytes.readUInt32LE(12)));
  if (!json.meshes?.length) throw new Error('No meshes');
  const resources = [...(json.buffers || []), ...(json.images || [])];
  if (resources.some(item => item.uri && !item.uri.startsWith('data:'))) {
    throw new Error('External images or buffers must be embedded in the GLB');
  }
  if (json.extensionsRequired?.some(ext => /draco_mesh_compression|meshopt_compression|texture_basisu/.test(ext))) {
    throw new Error('Export without Draco, Meshopt or KTX2 compression');
  }
  return json;
}

// Ordinary script tags load local resources under file://. Split base64 on
// boundaries of three bytes to keep each decode small and independently valid.
export function pack(id, bytes, write) {
  if (!Object.hasOwn(models, id)) throw new Error('Unknown model ' + id);
  checkGLB(bytes);
  const data = gzipSync(bytes, { level: 6 });
  const size = 192 * 1024;
  write('globalThis.coastModel(' + JSON.stringify(id) + ',' + bytes.length + ',[\n');
  for (let i = 0; i < data.length; i += size) {
    write('"' + data.toString('base64', i, i + size) + '",\n');
  }
  write(']);\n');
  return data.length;
}

function run(ids) {
  const output = new URL('./data/', import.meta.url);
  mkdirSync(output, { recursive: true });
  for (const id of ids.length ? ids : Object.keys(models)) {
    try {
      if (!Object.hasOwn(models, id)) throw new Error('Expected ' + Object.keys(models).join(', '));
      const bytes = readFileSync(new URL(models[id].file, import.meta.url));
      const target = new URL(id + '.js', output);
      const temp = new URL(id + '.js.part', output);
      let first = true;
      const packed = pack(id, bytes, chunk => {
        if (first) writeFileSync(temp, chunk);
        else appendFileSync(temp, chunk);
        first = false;
      });
      renameSync(temp, target);
      console.log(id + ': ' + bytes.length + ' bytes GLB, ' + packed + ' bytes gzip -> data/' + id + '.js');
    } catch (err) {
      console.error(id + ': ' + err.message);
      process.exitCode = 1;
    }
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  run(process.argv.slice(2));
}
