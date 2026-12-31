// Traz os bots da versão antiga (branch ai/main) para o formato novo. Rodado uma vez; depois os arquivos
// gerados são editados à mão. Uso: node scripts/import-bots.mjs <pasta com um checkout da ai/main>
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join, resolve } from 'node:path';

const old = resolve(process.argv[2]), root = resolve(import.meta.dirname, '..');
const require = createRequire(join(old, 'package.json'));
const { build } = require('rolldown');
const out = join(root, 'src/bots'), tmp = join(old, '.import-tmp');
mkdirSync(tmp, { recursive: true });

const ids = readdirSync(join(old, 'src/bots')).filter((d) => existsSync(join(old, 'src/bots', d, d + '.ts')));
writeFileSync(join(tmp, 'entry.tsx'), [
  ...ids.map((id, i) => `import b${i} from '../src/bots/${id}/${id}';`),
  "import { Avatar } from '../src/components/Avatar';",
  "import { renderToStaticMarkup } from 'react-dom/server';",
  `export const bots = [${ids.map((_, i) => 'b' + i)}];`,
  'export const svg = (props: any) => renderToStaticMarkup(<Avatar {...props} />);',
].join('\n'));
await build({ input: join(tmp, 'entry.tsx'), cwd: old, platform: 'node', logLevel: 'silent', output: { file: join(tmp, 'bundle.mjs'), format: 'esm' } });
const { bots, svg } = await import(join(tmp, 'bundle.mjs'));
bots.forEach((b, i) => (b.id = ids[i]));   // a pasta é o id

/* ---------- retratos ---------- */
const MOODS = ['neutral', 'happy', 'sad', 'surprised', 'thinking', 'smug', 'angry'];
const SIZE = 200, COLUMNS = 4;
const { chromium } = createRequire(execFileSync('npm', ['root', '-g']).toString().trim() + '/')('playwright');
const browser = await chromium.launch(), page = await browser.newPage();
mkdirSync(join(root, 'public/portraits'), { recursive: true });

async function sheet(bot) {
  const frames = MOODS.map((mood) => [mood, { look: bot.look, mood }]);
  for (const [name, p] of Object.entries(bot.personas ?? {})) {
    const look = { ...bot.look, ...p.look };
    frames.push([name, { look, mood: 'neutral' }]);
    if (bot.look.errorGlow) frames.push([name + 'Glow', { look, mood: 'neutral', glow: true }]);
  }
  if (bot.look.errorGlow) frames.push(['glow', { look: bot.look, mood: 'angry', glow: true }]);
  const rows = Math.ceil(frames.length / COLUMNS);
  await page.setViewportSize({ width: COLUMNS * SIZE, height: rows * SIZE });
  await page.setContent(`<style>body{margin:0;display:grid;grid-template-columns:repeat(${COLUMNS},${SIZE}px);grid-auto-rows:${SIZE}px}</style>` +
    frames.map(([, props]) => `<div>${svg({ ...props, size: SIZE })}</div>`).join(''));
  await page.screenshot({ path: join(root, `public/portraits/${bot.id}.png`), omitBackground: true });
  return { sheet: `portraits/${bot.id}.png`, size: SIZE, columns: COLUMNS, faces: Object.fromEntries(frames.map(([n], i) => [n, i])) };
}

/* ---------- traços: do perfil antigo para o novo ---------- */
function traits(bot) {
  const p = bot.profile, s = p.style ?? {};
  const r = (x) => Math.round(Math.max(0, Math.min(1, x)) * 100) / 100;
  const clean = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v > 0));
  const rating = typeof bot.rating === 'number' ? bot.rating : 2000;
  const beginner = rating < 800;
  return {
    calculation: { depth: Math.max(1, Math.min(p.depth, 6)), noise: Math.round((1 - p.precision) * 150) + 5 },
    blind: clean({ hanging: r((1 - p.discipline) * 0.6), threats: r(p.tunnel * 0.7), backward: r((1 - p.longSight) * 0.7), longRange: r((1 - p.longSight) * 0.7), knights: r((1 - p.longSight) * 0.6) }),
    habits: clean({ captureHappy: r(p.greed), checkHappy: r(p.checks), tradeHappy: r(p.trades), earlyQueen: beginner ? 0.6 : 0, exposedKing: beginner ? 0.5 : 0 }),
    style: clean({ aggression: r(p.aggression), tactician: r(p.tactician ?? (s.tactics ?? 0) / 6), sacrifice: r((s.tricky ?? 0) / 25), trappy: r((s.trap ?? 0) / 12), prophylaxis: r((s.prophylaxis ?? 0) / 8), endgame: r(p.endgame - 0.5) * 2, simplifyAhead: r(p.trades) }),
    temperament: { composure: r(p.composure), tilt: r(p.tilt), impulsive: r((1 - p.precision) * 0.5), complacency: r((1 - p.discipline) * 0.4), swindler: p.aggression > 0.5 ? 0.4 : 0.2, timeTrouble: r(1 - p.composure), resigns: rating >= 1800 ? 0.5 : 0 },
  };
}

/* ---------- livro: lista de linhas com peso → árvore ---------- */
function book(openings) {
  const tree = {};
  for (const { moves, weight, side } of openings) {
    const sans = moves.split(' ');
    const mine = side ?? (sans.length - 1) % 2;   // sem cor declarada: quem faz o último lance da linha
    let level = tree;
    sans.forEach((san, ply) => {
      const node = (level[san] ??= { weight: 0 });
      /* só as linhas da cor que está jogando dizem com que frequência ele escolhe este lance */
      if (ply % 2 === mine) node.weight += weight;
      if (ply < sans.length - 1) level = node.next ??= {};
    });
  }
  return tree;
}
const bookText = (node, pad) => '{\n' + Object.entries(node).map(([san, n]) =>
  `${pad}  ${/^[a-zA-Z]\w*$/.test(san) ? san : `'${san}'`}: { weight: ${n.weight}${n.next ? `, next: ${bookText(n.next, pad + '  ')}` : ''} },`).join('\n') + `\n${pad}}`;

const literal = (o, pad = '') => {
  if (typeof o === 'string') return `'${o.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
  if (typeof o !== 'object') return JSON.stringify(o);
  const items = Object.entries(o).map(([k, v]) => `${k}: ${literal(v, pad + '  ')}`);
  const flat = `{ ${items.join(', ')} }`;
  return flat.length < 110 ? flat : `{\n${items.map((i) => `${pad}  ${i},`).join('\n')}\n${pad}}`;
};

/* ---------- arquivos ---------- */
const lineImports = (text) => text.replace(/from (['"])\.\.\/(\w+)\1/g, "from '../$2.ts'").replace(/Goth\.exe/g, 'Evil Coach');
for (const bot of bots) {
  const id = bot.id, dir = join(out, id);
  mkdirSync(dir, { recursive: true });
  const files = readdirSync(join(old, 'src/bots', id)).filter((f) => /^(lines|evil)\./.test(f));
  for (const f of files) writeFileSync(join(dir, f), lineImports(readFileSync(join(old, 'src/bots', id, f), 'utf8')));

  const tree = book(bot.profile.openings ?? []);
  writeFileSync(join(dir, 'book.ts'), `import type { Book } from '../../layers/types.ts';\n\nexport default ${bookText(tree, '')} satisfies Book;\n`);
  const portrait = await sheet(bot);
  const exportName = (f) => readFileSync(join(dir, f), 'utf8').match(/export const (\w+)/)[1];
  const loader = (prefix) => `async (lang) => (lang === 'pt' ? (await import('./${prefix}.pt.ts')).${exportName(prefix + '.pt.ts')} : (await import('./${prefix}.en.ts')).${exportName(prefix + '.en.ts')})`;
  const evil = bot.personas?.evil ? `
  personas: [{
    id: 'evil',
    name: 'Evil Coach',
    /* assume quando a partida está contra você e só larga o lugar quando ela volta a equilibrar */
    when: (mind, _game, active) => mind.confidence > (active ? 0.5 : 0.65),
    face: 'evil',
    lines: ${loader('evil')},
  }],` : '';
  writeFileSync(join(dir, 'bot.ts'), `import type { BotDescriptor } from '../../layers/types.ts';
import { FACES } from '../faces.ts';

export default {
  id: '${id}',
  name: ${literal(bot.name)},
  bio: ${literal(bot.bio, '  ')},
  rating: ${literal(bot.rating)},
  category: '${bot.category}',
  traits: ${literal(traits(bot), '  ')},
  coaching: ${literal(bot.coaching ?? {}, '  ')},
  book: async () => (await import('./book.ts')).default,
  portrait: ${literal(portrait, '  ')},
  faceFor: FACES,
  lines: ${loader('lines')},${evil}
} satisfies BotDescriptor;
`);
}
await browser.close();

/* o que as falas usam: tipos, "match", "inOrder"/"inARow" e a escolha na árvore */
const shared = (f) => readFileSync(join(old, 'src/bots', f), 'utf8').replace(/from (['"])\.\/(\w+)\1/g, "from './$2.ts'");
for (const f of ['match.ts', 'cues.ts', 'pick.ts']) writeFileSync(join(out, f), shared(f));
const types = readFileSync(join(old, 'src/bots/types.ts'), 'utf8');
const speech = types.slice(types.indexOf('export type Category'), types.indexOf('export interface Hooks'))
  .replace(/ChessNS\.OpeningKind/g, 'string');
writeFileSync(join(out, 'types.ts'), `/* A árvore de falas (como na versão anterior). Um ramo é uma lista, um match(...) ou casos com "default".
   Nas falas: {move}, {a}, {de}, {por}, {A}, {n} e {opening} são preenchidos na hora. */
import type { Line } from './cues.ts';
import type { Match } from './match.ts';

${speech}`);
const chat = readFileSync(join(old, 'src/app/chat.ts'), 'utf8');
const moods = chat.slice(chat.indexOf("start: 'happy'"), chat.indexOf("'end.draw': 'neutral',") + "'end.draw': 'neutral',".length);
writeFileSync(join(out, 'faces.ts'), `/* Rosto usado em cada momento quando o bot não define o seu. A chave é o caminho da fala. */\nexport const FACES: Record<string, string> = {\n  ${moods}\n};\n`);
writeFileSync(join(out, 'index.ts'), `import type { BotDescriptor } from '../layers/types.ts';
${bots.map((b) => `import ${b.id} from './${b.id}/bot.ts';`).join('\n')}

/* rating em texto ("???") fica no fim */
const order = (b: BotDescriptor) => (typeof b.rating === 'number' ? b.rating : Infinity);
export const BOTS: BotDescriptor[] = [${bots.map((b) => b.id).join(', ')}].sort((a, b) => order(a) - order(b) || 0);
`);
rmSync(tmp, { recursive: true, force: true });
console.log(bots.length + ' bots importados');
