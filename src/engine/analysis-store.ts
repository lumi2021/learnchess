/* Análises já feitas, guardadas no navegador, para continuar de onde parou. A chave inclui a rede e o bot:
   notas de pesos diferentes não se misturam. */
import type { Analysis } from './protocol';

const DB = 'learnchess', STORE = 'analysis', LIMIT = 20_000;

const request = <T>(r: IDBRequest<T>) => new Promise<T>((ok, fail) => { r.onsuccess = () => ok(r.result); r.onerror = () => fail(r.error); });

let database: Promise<IDBDatabase> | null = null;
function open() {
  database ??= new Promise((ok, fail) => {
    const r = indexedDB.open(DB, 1);
    r.onupgradeneeded = () => r.result.createObjectStore(STORE, { keyPath: 'key' }).createIndex('used', 'used');
    r.onsuccess = () => ok(r.result);
    r.onerror = () => fail(r.error);
  });
  return database;
}
const store = async (mode: IDBTransactionMode) => (await open()).transaction(STORE, mode).objectStore(STORE);

/* a mesma posição, sem os contadores de lances */
export const positionKey = (fen: string, weights: string) => weights + ' ' + fen.split(' ').slice(0, 4).join(' ');

/* sem IndexedDB (modo privado, por exemplo) a análise só não é lembrada */
export async function recall(key: string): Promise<Analysis | null> {
  try { return (await request((await store('readonly')).get(key)))?.analysis ?? null; } catch { return null; }
}

export async function remember(key: string, analysis: Analysis): Promise<void> {
  try {
    const old = await recall(key);
    if (old && (old.depth > analysis.depth || (old.depth === analysis.depth && (old.lines.length > analysis.lines.length || (!!old.capped && !analysis.capped))))) return;
    const s = await store('readwrite');
    await request(s.put({ key, analysis, used: Date.now() }));
    let extra = (await request(s.count())) - LIMIT;
    if (extra > 0) s.index('used').openCursor().onsuccess = (e) => {   // descarta as mais antigas
      const cursor = (e.target as IDBRequest<IDBCursorWithValue | null>).result;
      if (cursor && extra-- > 0) { cursor.delete(); cursor.continue(); }
    };
  } catch { /* ver acima */ }
}
