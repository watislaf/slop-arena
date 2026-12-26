// Checks every game in games/ and builds the arena page into _site/. It reads files only and never runs a game.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..'), GAMES = path.join(ROOT, 'games'), OUT = path.join(ROOT, '_site');
const MAX = 10 * 1024 * 1024;
const TYPES = new Set('.html .js .mjs .css .json .md .txt .png .jpg .jpeg .webp .gif .svg .mp3 .m4a .ogg .wav .woff2 .woff .ttf .glb .gltf .bin .wasm .glsl'.split(' '));
const CODE = new Set(['.html', '.js', '.mjs', '.css', '.svg']);
const bad = [], games = [];

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => {
    const p = path.join(dir, e.name);
    if (e.isSymbolicLink()) { bad.push(`${path.relative(ROOT, p)}: links to other files are not allowed`); return []; }
    return e.isDirectory() ? walk(p) : [p];
  });
}

for (const e of fs.readdirSync(GAMES, { withFileTypes: true })) {
  if (e.name === '.DS_Store') continue;
  const say = t => bad.push(`games/${e.name}: ${t}`), dir = path.join(GAMES, e.name);
  if (!e.isDirectory()) { say('put every file in the folder of a game'); continue; }
  if (!/^[a-z0-9][a-z0-9-]{1,40}$/.test(e.name)) say('the folder name may have only small letters, numbers and dashes');
  const files = walk(dir);
  if (!fs.existsSync(path.join(dir, 'index.html'))) say('index.html is missing');
  if (files.reduce((n, f) => n + fs.statSync(f).size, 0) > MAX) say('bigger than 10 MB');
  for (const f of files) {
    const name = path.relative(dir, f), ext = path.extname(f).toLowerCase();
    if (path.basename(f) === '.DS_Store') continue;
    if (!TYPES.has(ext)) say(`${name}: this type of file is not allowed`);
    if (!CODE.has(ext)) continue;
    // A first look only. A person still reads the code before the merge.
    const text = fs.readFileSync(f, 'utf8').replaceAll('http://www.w3.org/', '');
    if (/(?:src|href|action)\s*=\s*["']?\s*(?:https?:)?\/\/|(?:fetch|import|importScripts|WebSocket|EventSource|sendBeacon|url)\s*\(\s*["'`]?\s*(?:https?:|wss?:)?\/\/|from\s*["'](?:https?:)?\/\//i.test(text)) say(`${name}: it asks another site for something`);
  }
  let g;
  try { g = JSON.parse(fs.readFileSync(path.join(dir, 'game.json'), 'utf8')); } catch { say('game.json is missing or broken'); continue; }
  for (const [k, max] of [['title', 40], ['hook', 120], ['author', 40], ['made_with', 60], ['license', 40]])
    if (typeof g[k] !== 'string' || !g[k].trim() || g[k].length > max) say(`game.json: "${k}" must be a text of 1 to ${max} letters`);
  if (g.link !== undefined && !/^https:\/\/[^\s"'<>]+$/.test(g.link)) say('game.json: "link" must start with https://');
  games.push({ id: e.name, ...g });
}

if (bad.length) { console.error('Not OK:\n- ' + bad.join('\n- ')); process.exit(1); }

const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
games.sort((a, b) => a.title.localeCompare(b.title));
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT);
fs.cpSync(GAMES, path.join(OUT, 'games'), { recursive: true });
const cards = games.map(g => `<li><h2>${esc(g.title)}</h2><p>${esc(g.hook)}</p><p class="by">by ${g.link ? `<a href="${esc(g.link)}" rel="nofollow noopener" target="_blank">${esc(g.author)}</a>` : esc(g.author)}, made with ${esc(g.made_with)}</p><button data-game="${esc(g.id)}" data-title="${esc(g.title)}">Play</button></li>`).join('\n');
fs.writeFileSync(path.join(OUT, 'index.html'), fs.readFileSync(path.join(ROOT, 'page.html'), 'utf8').replace('<!-- games -->', () => cards));
console.log(`OK: ${games.length} ${games.length === 1 ? 'game' : 'games'}`);
