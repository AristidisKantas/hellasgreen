// Local tool: choose how each photo is cropped (the "focus point") without touching code.
//   npm run photos:reframe   → open http://localhost:4500
// Click on the part of the photo that must stay in the middle (e.g. a face), nudge with the arrows,
// press Save. Values are stored in src/data/focus.json and used by <Photo/> everywhere.
// The server only listens on 127.0.0.1 and is not part of the published site.
import { createServer } from 'node:http';
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const photosDir = path.join(root, 'src', 'assets', 'photos');
const focusFile = path.join(root, 'src', 'data', 'focus.json');
const pagesDir = path.join(root, 'src', 'pages');
const PORT = Number(process.env.PORT) || 4500;

const readFocus = () => (existsSync(focusFile) ? JSON.parse(readFileSync(focusFile, 'utf8') || '{}') : {});

// Which frames (aspect ratios) does each photo appear in? Scan <Photo id="…" ratio="…"> in the pages.
function usageRatios() {
  const out = {};
  const files = [];
  const walk = (d) =>
    readdirSync(d, { withFileTypes: true }).forEach((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : files.push(path.join(d, e.name))));
  walk(pagesDir);
  for (const f of files.filter((f) => f.endsWith('.astro'))) {
    const src = readFileSync(f, 'utf8');
    for (const m of src.matchAll(/<Photo\b[^>]*?\bid="([^"]+)"[^>]*?\bratio="([^"]+)"/gs)) {
      (out[m[1]] ??= new Set()).add(m[2].replace(/\s+/g, ' '));
    }
  }
  return Object.fromEntries(Object.entries(out).map(([k, v]) => [k, [...v]]));
}

function listPhotos() {
  const focus = readFocus();
  const usage = usageRatios();
  return readdirSync(photosDir)
    .filter((f) => /\.(jpe?g|png|webp)$/i.test(f) && !/^logo\./i.test(f))
    .map((f) => {
      const id = f.replace(/\.[^.]+$/, '');
      return { id, file: f, position: focus[id] ?? null, ratios: usage[id] ?? [] };
    });
}

const html = `<!doctype html>
<html lang="el"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Reframe φωτογραφιών</title>
<style>
  :root { --orange:#fe9300; --green:#14532d; --line:#dfe6e1; }
  * { box-sizing: border-box; }
  body { margin:0; font:15px/1.45 system-ui, "Segoe UI", sans-serif; color:#16251c; display:grid; grid-template-columns: 250px 1fr; height:100vh; }
  aside { border-right:1px solid var(--line); overflow:auto; background:#f5f8f6; }
  aside h1 { font-size:16px; margin:0; padding:14px; position:sticky; top:0; background:#f5f8f6; border-bottom:1px solid var(--line); }
  aside button { all:unset; display:flex; gap:8px; align-items:center; width:100%; padding:7px 14px; cursor:pointer; font-size:13px; }
  aside button:hover { background:#e7efe9; }
  aside button.on { background:var(--green); color:#fff; }
  aside img { width:42px; height:32px; object-fit:cover; border-radius:4px; flex:none; }
  aside .dot { margin-left:auto; width:9px; height:9px; border-radius:50%; background:var(--orange); }
  main { overflow:auto; padding:18px 24px; }
  .row { display:flex; gap:24px; flex-wrap:wrap; align-items:flex-start; }
  #stage { position:relative; display:inline-block; cursor:crosshair; line-height:0; }
  #stage img { max-width:min(560px, 90vw); max-height:70vh; border-radius:8px; }
  #pin { position:absolute; width:22px; height:22px; margin:-11px 0 0 -11px; border:3px solid var(--orange); border-radius:50%; background:rgb(255 147 0 / 25%); pointer-events:none; box-shadow:0 0 0 2px #fff; }
  .frames { display:flex; gap:14px; flex-wrap:wrap; }
  .frame { text-align:center; font-size:12px; color:#555; }
  .frame div { width:var(--w); aspect-ratio:var(--r); border-radius:10px; overflow:hidden; border:1px solid var(--line); background:#ddd; }
  .frame img { width:100%; height:100%; object-fit:cover; display:block; }
  .bar { display:flex; gap:10px; align-items:center; flex-wrap:wrap; margin:14px 0; }
  .btn { padding:8px 14px; border:1px solid var(--green); border-radius:8px; background:#fff; cursor:pointer; font:inherit; color:var(--green); }
  .btn.p { background:var(--orange); border-color:var(--orange); color:#1f1300; font-weight:700; }
  code { background:#eef3ef; padding:2px 7px; border-radius:5px; }
  #msg { color:var(--green); font-weight:600; }
  .hint { color:#58675d; max-width:60ch; }
</style>
<aside><h1>Φωτογραφίες</h1><div id="list"></div></aside>
<main>
  <h2 id="title" style="margin-top:0">Διάλεξε φωτογραφία</h2>
  <p class="hint">Κάνε κλικ στο σημείο που πρέπει να μένει στο κέντρο του κάδρου (π.χ. το πρόσωπο). Με τα βελάκια το μετακινείς λίγο. Δεξιά βλέπεις πώς θα φαίνεται στο site.</p>
  <div class="row">
    <div><div id="stage"><img id="big" alt=""><div id="pin" hidden></div></div></div>
    <div>
      <div class="bar">
        <button class="btn" data-n="up">↑ πιο ψηλά</button>
        <button class="btn" data-n="down">↓ πιο χαμηλά</button>
        <button class="btn" data-n="left">← αριστερά</button>
        <button class="btn" data-n="right">→ δεξιά</button>
      </div>
      <div class="bar">
        Τιμή: <code id="val">—</code>
        <button class="btn p" id="save">Αποθήκευση</button>
        <button class="btn" id="reset">Επαναφορά (κέντρο)</button>
        <span id="msg"></span>
      </div>
      <div class="frames" id="frames"></div>
    </div>
  </div>
</main>
<script>
let photos = [], cur = null, pos = [50, 50];
const $ = (s) => document.querySelector(s);
const parse = (p) => (p ? p.split(/\\s+/).map((v) => parseFloat(v)) : [50, 50]);
const fmt = () => Math.round(pos[0]) + '% ' + Math.round(pos[1]) + '%';
const frameRatios = () => (cur.ratios.length ? cur.ratios : ['4 / 3', '4 / 5', '21 / 9']);
const ratioNum = (r) => { const [a, b] = r.split('/').map(Number); return a / b; };

// The frame that crops the photo the most is the one that decides the position.
function mainFrame() {
  const ai = $('#big').naturalWidth / $('#big').naturalHeight;
  return ratioNum(frameRatios().slice().sort((a, b) => Math.abs(Math.log(ratioNum(b) / ai)) - Math.abs(Math.log(ratioNum(a) / ai)))[0]);
}
function centerOn(fx, fy) {
  const img = $('#big'); const ai = img.naturalWidth / img.naturalHeight;
  const af = mainFrame();
  const solve = (f, v) => (v >= 1 ? 50 : Math.min(100, Math.max(0, ((f - v / 2) / (1 - v)) * 100)));
  if (ai > af) return [solve(fx, af / ai), 50];
  return [50, solve(fy, ai / af)];
}
function render() {
  if (!cur) return;
  $('#val').textContent = fmt();
  const pin = $('#pin'); pin.hidden = false;
  $('#frames').innerHTML = frameRatios().map((r) => {
    const n = ratioNum(r); const w = n >= 1.6 ? 330 : n >= 1 ? 190 : 130;
    return '<div class="frame"><div style="--w:' + w + 'px;--r:' + r.replace(/ /g,'') + '"><img src="/img/' + cur.file + '" style="object-position:' + fmt() + '"></div>' + r + '</div>';
  }).join('');
  const img = $('#big'); const ai = img.naturalWidth / img.naturalHeight; const af = mainFrame();
  // pin shows the current middle of the most-cropped frame
  let cx = 50, cy = 50;
  if (ai > af) { const v = af / ai; cx = (pos[0] / 100 * (1 - v) + v / 2) * 100; } else { const v = ai / af; cy = (pos[1] / 100 * (1 - v) + v / 2) * 100; }
  pin.style.left = cx + '%'; pin.style.top = cy + '%';
}
function pick(p) {
  cur = p; pos = parse(p.position); $('#msg').textContent = '';
  $('#title').textContent = p.id + (p.ratios.length ? '  ·  κάδρα: ' + p.ratios.join(', ') : '  ·  (δεν εμφανίζεται άμεσα σε σελίδα)');
  const img = $('#big'); img.onload = render; img.src = '/img/' + p.file + '?' + Date.now();
  document.querySelectorAll('aside button').forEach((b) => b.classList.toggle('on', b.dataset.id === p.id));
}
function drawList() {
  $('#list').innerHTML = photos.map((p) => '<button data-id="' + p.id + '"><img src="/img/' + p.file + '" loading="lazy"><span>' + p.id + '</span>' + (p.position ? '<i class="dot" title="έχει αποθηκευμένη τιμή"></i>' : '') + '</button>').join('');
  document.querySelectorAll('aside button').forEach((b) => (b.onclick = () => pick(photos.find((p) => p.id === b.dataset.id))));
}
$('#stage').addEventListener('click', (e) => {
  if (!cur) return; const r = $('#big').getBoundingClientRect();
  pos = centerOn((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height); render();
});
document.querySelectorAll('[data-n]').forEach((b) => (b.onclick = () => {
  if (!cur) return; const d = { up: [0, 3], down: [0, -3], left: [-3, 0], right: [3, 0] }[b.dataset.n];
  pos = [Math.min(100, Math.max(0, pos[0] + d[0])), Math.min(100, Math.max(0, pos[1] + d[1]))]; render();
}));
$('#reset').onclick = () => { if (cur) { pos = [50, 50]; render(); } };
$('#save').onclick = async () => {
  if (!cur) return;
  const r = await fetch('/api/focus', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: cur.id, position: fmt() }) });
  if (r.ok) { cur.position = fmt(); $('#msg').textContent = 'Αποθηκεύτηκε ✓ (' + cur.id + ' → ' + fmt() + ')'; drawList(); pick(cur); $('#msg').textContent = 'Αποθηκεύτηκε ✓'; } else $('#msg').textContent = 'Σφάλμα αποθήκευσης';
};
fetch('/api/photos').then((r) => r.json()).then((d) => { photos = d; drawList(); });
</script></html>`;

const server = createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  if (url.pathname === '/') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    return res.end(html);
  }
  if (url.pathname === '/api/photos') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify(listPhotos()));
  }
  if (url.pathname.startsWith('/img/')) {
    const name = path.basename(decodeURIComponent(url.pathname.slice(5)));
    const file = path.join(photosDir, name);
    if (!existsSync(file)) {
      res.writeHead(404);
      return res.end();
    }
    const type = /\.png$/i.test(name) ? 'image/png' : /\.webp$/i.test(name) ? 'image/webp' : 'image/jpeg';
    res.writeHead(200, { 'Content-Type': type, 'Cache-Control': 'no-store' });
    return res.end(readFileSync(file));
  }
  if (url.pathname === '/api/focus' && req.method === 'POST') {
    let body = '';
    req.on('data', (c) => (body += c));
    req.on('end', () => {
      try {
        const { id, position } = JSON.parse(body);
        if (!/^[a-z0-9-]+$/i.test(id) || !/^\d{1,3}% \d{1,3}%$/.test(position)) throw new Error('bad input');
        const focus = readFocus();
        if (position === '50% 50%') delete focus[id];
        else focus[id] = position;
        const sorted = Object.fromEntries(Object.entries(focus).sort(([a], [b]) => a.localeCompare(b)));
        writeFileSync(focusFile, JSON.stringify(sorted, null, 2) + '\n');
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end('{"ok":true}');
      } catch {
        res.writeHead(400);
        res.end('{"ok":false}');
      }
    });
    return;
  }
  res.writeHead(404);
  res.end();
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`\nReframe tool: http://localhost:${PORT}\nΤελείωσες; πάτα Ctrl+C. Οι τιμές μένουν στο src/data/focus.json (κάνε commit + push).\n`);
});
