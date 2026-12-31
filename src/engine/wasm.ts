/* Carrega o WASM e passa texto e bytes para dentro dele. Serve no worker e nos testes. */
interface Exports {
  memory: WebAssembly.Memory;
  alloc(len: number): number;
  dealloc(ptr: number, len: number): void;
  command(ptr: number, len: number): bigint;
  load_net(ptr: number, len: number): number;
  load_bot(ptr: number, len: number): number;
}

export async function instantiate(binary: BufferSource) {
  const x = (await WebAssembly.instantiate(binary, {})).instance.exports as unknown as Exports;
  const withBytes = <T>(data: Uint8Array, use: (ptr: number, len: number) => T): T => {
    const len = data.length, ptr = x.alloc(len);
    new Uint8Array(x.memory.buffer, ptr, len).set(data);
    try { return use(ptr, len); } finally { x.dealloc(ptr, len); }
  };
  return {
    command(text: string): string {
      const packed = withBytes(new TextEncoder().encode(text), x.command);
      const ptr = Number(packed >> 32n), len = Number(packed & 0xffffffffn);
      const reply = new TextDecoder().decode(new Uint8Array(x.memory.buffer, ptr, len));
      x.dealloc(ptr, len);
      return reply;
    },
    loadNet: (data: Uint8Array) => withBytes(data, x.load_net) === 1,
    /* vazio = camada da rede base */
    loadBot: (data: Uint8Array) => withBytes(data, x.load_bot) === 1,
  };
}
