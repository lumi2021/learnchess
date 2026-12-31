/* Pesos da NNUE. Cada arquivo tem o hash do conteúdo no nome, então o que está no cache nunca fica velho:
   só o manifesto é revalidado, e só é baixado o que ainda não está guardado. */
export interface Manifest {
  net: string;                   // rede base
  bots: Record<string, string>;  // camada de saída de cada bot
}

const CACHE = 'learnchess-weights';

/* Cache API pode não existir (contexto sem https) ou falhar: aí vale o cache normal do navegador */
const open = async () => { try { return await caches.open(CACHE); } catch { return null; } };

export async function loadManifest(base: string): Promise<Manifest> {
  const url = base + 'manifest.json', cache = await open();
  try {
    const res = await fetch(url, { cache: 'no-cache' });
    if (!res.ok) throw new Error(`manifest ${res.status}`);
    await cache?.put(url, res.clone());
    const manifest: Manifest = await res.json();
    await prune(cache, base, manifest);
    return manifest;
  } catch (error) {
    const saved = await cache?.match(url);   // sem rede: usa o último manifesto
    if (saved) return saved.json();
    throw error;
  }
}

export async function loadWeights(base: string, file: string): Promise<Uint8Array> {
  const url = base + file, cache = await open();
  let res = await cache?.match(url);
  if (!res) {
    res = await fetch(url);
    if (!res.ok) throw new Error(`${file} ${res.status}`);
    await cache?.put(url, res.clone()).catch(() => {});   // sem espaço: segue sem guardar
  }
  return new Uint8Array(await res.arrayBuffer());
}

/* apaga versões antigas */
async function prune(cache: Cache | null, base: string, manifest: Manifest) {
  if (!cache) return;
  const keep = new Set(['manifest.json', manifest.net, ...Object.values(manifest.bots)].map((f) => new URL(base + f, location.href).href));
  for (const request of await cache.keys()) if (!keep.has(request.url)) await cache.delete(request);
}
