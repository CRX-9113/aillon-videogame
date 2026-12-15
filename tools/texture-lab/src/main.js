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
  if (view === 'close') {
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
  panel.textContent = lines.join('\n');
  window.__perf = result;
  window.__ready = true;
} catch (e) { fail(e); }
