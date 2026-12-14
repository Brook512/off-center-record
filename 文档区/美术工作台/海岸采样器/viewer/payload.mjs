// Decompress while decoding so even a large GLB needs only one full output buffer.
export async function unpack(size, chunks) {
  const result = new Uint8Array(size);
  let index = 0, offset = 0;
  const compressed = new ReadableStream({
    pull(controller) {
      if (index === chunks.length) { controller.close(); return; }
      const base64 = chunks[index];
      chunks[index++] = null;
      if (Uint8Array.fromBase64) {
        controller.enqueue(Uint8Array.fromBase64(base64));
      } else {
        const text = atob(base64);
        const data = new Uint8Array(text.length);
        for (let i = 0; i < data.length; ++i) data[i] = text.charCodeAt(i);
        controller.enqueue(data);
      }
    }
  });
  const reader = compressed.pipeThrough(new DecompressionStream('gzip')).getReader();
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    result.set(value, offset);
    offset += value.byteLength;
  }
  if (offset !== size) throw new Error('模型数据不完整，请重新打包。');
  return result.buffer;
}

export function readModel(id, onDecode) {
  if (globalThis.coastOffline?.model?.[0] === id) {
    const [,size,chunks] = globalThis.coastOffline.model;
    delete globalThis.coastOffline.model;
    onDecode();
    return unpack(size, chunks);
  }
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    let pending = true;
    const cleanup = () => {
      pending = false;
      script.remove();
      delete globalThis.coastModel;
    };
    globalThis.coastModel = (name, size, chunks) => {
      cleanup();
      if (name !== id) { reject(new Error('模型文件名与内容不一致。')); return; }
      onDecode();
      resolve(unpack(size, chunks));
    };
    const fail = () => {
      if (!pending) return;
      cleanup();
      reject(new Error('无法读取 data/' + id + '.js，检查离线包是否完整。'));
    };
    script.onerror = script.onload = fail;
    script.src = './data/' + id + '.js';
    document.head.appendChild(script);
  });
}
