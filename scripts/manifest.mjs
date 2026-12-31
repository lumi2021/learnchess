// Dá a cada arquivo de pesos um nome com o hash do conteúdo e escreve o manifesto.
// Peso que não mudou mantém o nome, e o navegador não o baixa de novo.
// Uso: node scripts/manifest.mjs  (lê public/weights/base.nnue e public/weights/bots/*.bot)
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, renameSync, unlinkSync, writeFileSync } from 'node:fs';

const dir = new URL('../public/weights/', import.meta.url);
const path = (name) => new URL(name, dir);
const old = existsSync(path('manifest.json')) ? JSON.parse(readFileSync(path('manifest.json'))) : { net: null, bots: {} };

function publish(source, previous, prefix, ext) {
  if (!existsSync(path(source))) return previous;
  const hash = createHash('sha256').update(readFileSync(path(source))).digest('hex').slice(0, 12);
  const file = `${prefix}-${hash}.${ext}`;
  if (previous && previous !== file && existsSync(path(previous))) unlinkSync(path(previous));
  renameSync(path(source), path(file));
  return file;
}

const net = publish('base.nnue', old.net, 'base', 'nnue');
const bots = { ...old.bots };
if (existsSync(path('bots'))) {
  for (const name of readdirSync(path('bots'))) {
    const id = name.match(/^([a-z]+)\.bot$/)?.[1];
    if (id) bots[id] = publish(`bots/${name}`, bots[id], `bots/${id}`, 'bin');
  }
}
writeFileSync(path('manifest.json'), JSON.stringify({ net, bots }, null, 2) + '\n');
