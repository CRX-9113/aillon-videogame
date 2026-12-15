// Mesure ms/frame de chaque variante dans un vrai Chrome (headless), via le protocole DevTools.
// Usage (depuis la racine du dépôt, serveur statique déjà lancé sur PORT) :
//   node --experimental-websocket tools/texture-lab/measure.mjs [--gpu|--software] [--out fichier.json]
// Node 20.10+ : WebSocket expérimental. Aucune dépendance.
import { spawn } from 'node:child_process';
import { writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const args = process.argv.slice(2);
const software = !args.includes('--gpu');
const outIdx = args.indexOf('--out');
const out = outIdx >= 0 ? args[outIdx + 1] : null;
const PORT = process.env.LAB_PORT ?? '5199', DEBUG = 9333 + Math.floor(Math.random() * 500);
const CHROME = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const RUNS = 3;

const chrome = spawn(CHROME, ['--headless=new', '--hide-scrollbars', `--remote-debugging-port=${DEBUG}`, `--user-data-dir=${mkdtempSync(join(tmpdir(), 'lab-'))}`,
  ...(software ? ['--disable-gpu'] : []), 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function wsFor(url) {
  for (let i = 0; i < 50; i++) { try { const r = await fetch(`http://127.0.0.1:${DEBUG}/json/new?${encodeURIComponent(url)}`, { method: 'PUT' }); return (await r.json()).webSocketDebuggerUrl; } catch { await sleep(200); } }
  throw new Error('Chrome injoignable');
}

async function evalIn(ws, expr) {
  return new Promise((resolve, reject) => {
    const sock = new WebSocket(ws);
    sock.onopen = () => sock.send(JSON.stringify({ id: 1, method: 'Runtime.evaluate', params: { expression: expr, awaitPromise: true, returnByValue: true } }));
    sock.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id === 1) { sock.close(); d.error ? reject(new Error(JSON.stringify(d.error))) : resolve(d.result.result.value); } };
    sock.onerror = reject;
  });
}

const med = (a) => [...a].sort((x, y) => x - y)[a.length >> 1];
const result = { mode: software ? 'software (--disable-gpu)' : 'chrome headless (GPU par défaut)', chrome: null, runs: RUNS, variants: {} };
try {
  for (let v = 0; v <= 5; v++) {
    const runs = [];
    for (let r = 0; r < RUNS; r++) {
      const ws = await wsFor(`http://127.0.0.1:${PORT}/tools/texture-lab/index.html?variant=${v}&perf=1`);
      const value = await evalIn(ws, `new Promise((res) => { const t = setInterval(() => { if (window.__ready) { clearInterval(t); res(JSON.stringify({ ready: window.__ready, perf: window.__perf?.atlas && { atlas: window.__perf.atlas, baked: window.__perf.baked, st: window.__perf.st }, ua: navigator.userAgent })); } }, 200); })`);
      const d = JSON.parse(value); result.chrome ??= d.ua.match(/Chrome\/[\d.]+/)?.[0];
      if (d.ready !== true) throw new Error('page en erreur pour variant ' + v);
      runs.push(d.perf);
    }
    result.variants[v] = {
      atlas: { draws: runs[0].atlas.draws, submitMs: med(runs.map((r) => r.atlas.submitMs)), flushMs: med(runs.map((r) => r.atlas.flushMs)) },
      baked: { draws: runs[0].baked.draws, submitMs: med(runs.map((r) => r.baked.submitMs)), flushMs: med(runs.map((r) => r.baked.flushMs)) },
      st: runs[0].st,
    };
    console.log(`V${v}`, JSON.stringify({ atlas: result.variants[v].atlas, baked: result.variants[v].baked }));
  }
  if (out) writeFileSync(out, JSON.stringify(result, null, 1));
} finally { chrome.kill(); }
