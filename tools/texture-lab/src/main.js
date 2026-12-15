// index.html?variant=0..5            scène 320×240 logique rendue sur 960×720
//            &view=close              gros plan (Guilhem + Hugues + tapis) au zoom ×12 sur les pixels cuits
//            &perf=1                  mesure ms/frame (écrit le JSON dans #panel et window.__perf)
import { loadAssets, buildVariant, present, presentClose, atlasStats, fmtKB } from './lab.js';
import { measureFrame } from './perf.js';
import { VARIANTS } from './bake.js';

const q = new URLSearchParams(location.search);
const id = Number(q.get('variant') ?? 0);
const view = q.get('view') ?? 'scene';
const canvas = document.getElementById('view'), panel = document.getElementById('panel');
const fail = (e) => { panel.textContent = 'ERREUR ' + (e.stack || e); window.__ready = 'error'; };

try {
  const assets = await loadAssets();
  const build = buildVariant(id, assets);
  if (view === 'atlas') {
    const a = build.atlas.canvas, k = Math.max(1, Math.floor(1344 / a.width));
    canvas.width = a.width * k; canvas.height = a.height * k; document.body.classList.add('close');
    const c = canvas.getContext('2d'); c.imageSmoothingEnabled = false; c.fillStyle = '#6a6a78'; c.fillRect(0, 0, canvas.width, canvas.height); c.drawImage(a, 0, 0, canvas.width, canvas.height);
  } else if (view === 'sprites') {
    const sh = Object.values(build.sprites), k = Math.max(1, Math.floor(1344 / sh[0].canvas.width));
    canvas.width = sh[0].canvas.width * k; canvas.height = sh.reduce((a, s) => a + s.canvas.height * k, 0); document.body.classList.add('close');
    const c = canvas.getContext('2d'); c.imageSmoothingEnabled = false; c.fillStyle = '#b9b2a0'; c.fillRect(0, 0, canvas.width, canvas.height);
    let y = 0; for (const s of sh) { c.drawImage(s.canvas, 0, y, s.canvas.width * k, s.canvas.height * k); y += s.canvas.height * k; }
  } else if (view === 'layers') {
    const L = build.scene.layers; canvas.width = 960; canvas.height = 720; const c = canvas.getContext('2d'); c.fillStyle = '#c8c8d0'; c.fillRect(0, 0, 960, 720); for (const k of ['ao', 'tilt']) if (L[k]) c.drawImage(L[k], 0, 0, 960, 720);
  } else if (view === 'close') {
    document.body.classList.add('close');
    canvas.width = 1344; canvas.height = 1008;
    presentClose(build, canvas);
  } else present(build, canvas);

  const st = await atlasStats(build);
  const lines = [`${VARIANTS[id].label} — tuile ${st.tile}px, cuisson ${build.bakeMs.toFixed(0)} ms`];
  for (const r of st.rows) lines.push(`  ${r.name.padEnd(28)} ${r.w}×${r.h}  VRAM ${fmtKB(r.vram).padStart(8)}  PNG ${fmtKB(r.png).padStart(8)}`);
  lines.push(`  TOTAL VRAM ${fmtKB(st.totalVram)}  PNG ${fmtKB(st.totalPng)}   (mode pré-cuit : map ${fmtKB(st.bakedMapVram)} / PNG ${fmtKB(st.bakedMapPng)})`);
  const result = { variant: id, st };
  if (q.get('perf')) {
    result.atlas = measureFrame(build, 'atlas');
    result.baked = measureFrame(build, 'baked');
    lines.push(JSON.stringify({ atlas: result.atlas, baked: result.baked }));
  }
  if (q.get('debug')) {
    for (const n of ['floor_stone_a', 'floor_wood', 'rug_center', 'wall_face']) {
      const r = build.atlas.rect(n, 0), T = 16 * build.V.S, d = build.atlas.canvas.getContext('2d').getImageData(r.x, r.y, T, T).data;
      let a = [0, 0, 0]; for (let i = 0; i < d.length; i += 4) { a[0] += d[i]; a[1] += d[i + 1]; a[2] += d[i + 2]; }
      lines.push(`  mean ${n}: ` + a.map((v) => Math.round(v / (d.length / 4))).join(','));
    }
  }
  if (q.get('debug') && build.scene.layers.ao) { const a = build.scene.layers.ao, d = a.getContext('2d').getImageData(a.width / 2, a.height / 2, 1, 1).data; lines.push('  ao center px ' + d.join(',')); }
  panel.textContent = lines.join('\n');
  window.__perf = result;
  window.__ready = true;
} catch (e) { fail(e); }
