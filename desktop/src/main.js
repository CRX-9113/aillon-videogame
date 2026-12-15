'use strict';
const { app, BrowserWindow, Menu, protocol, session } = require('electron');
const fs = require('node:fs/promises');
const nodeFs = require('node:fs');
const path = require('node:path');

const SCHEME = 'app';
const HOST = 'jeu';
const ORIGIN = `${SCHEME}://${HOST}`;
const TITLE = 'Marseille, 1198';
// Dossier du build web (desktop/web), lisible aussi depuis l'archive asar.
const WEB_ROOT = path.resolve(__dirname, '..', 'web');
const DEVTOOLS_ALLOWED = !app.isPackaged && process.env.MARSEILLE_DEVTOOLS === '1';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.mp3': 'audio/mpeg',
  '.ogg': 'audio/ogg',
  '.wav': 'audio/wav',
  '.txt': 'text/plain; charset=utf-8',
  '.map': 'application/json',
};

const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "media-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self' data: blob:",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'none'",
].join('; ');

// Doit être appelé avant `app.whenReady()`.
protocol.registerSchemesAsPrivileged([
  {
    scheme: SCHEME,
    privileges: { standard: true, secure: true, supportFetchAPI: true },
  },
]);

function textResponse(status, body) {
  return new Response(body, {
    status,
    headers: { 'content-type': 'text/plain; charset=utf-8' },
  });
}

/**
 * Résout une URL app://jeu/... vers un fichier du build, ou null si elle
 * sort du dossier (traversée de chemin) ou n'est pas pour notre hôte.
 */
function resolveRequest(rawUrl) {
  let url;
  try {
    url = new URL(rawUrl);
  } catch {
    return null;
  }
  if (url.protocol !== `${SCHEME}:` || url.hostname !== HOST) return null;
  let pathname;
  try {
    pathname = decodeURIComponent(url.pathname);
  } catch {
    return null;
  }
  if (pathname.includes('\0') || pathname.includes('\\')) return null;
  if (pathname === '/' || pathname === '') pathname = '/index.html';
  const file = path.resolve(WEB_ROOT, '.' + pathname);
  if (file !== WEB_ROOT && !file.startsWith(WEB_ROOT + path.sep)) return null;
  return file;
}

async function handleRequest(request) {
  const file = resolveRequest(request.url);
  if (!file) return textResponse(403, 'Forbidden');
  try {
    const data = await fs.readFile(file);
    const type = MIME[path.extname(file).toLowerCase()] || 'application/octet-stream';
    return new Response(data, {
      status: 200,
      headers: { 'content-type': type, 'content-security-policy': CSP },
    });
  } catch {
    return textResponse(404, 'Not found');
  }
}

function buildMenu(getWin) {
  const toggleFullscreen = () => {
    const win = getWin();
    if (win) win.setFullScreen(!win.isFullScreen());
  };
  const template = [];
  if (process.platform === 'darwin') {
    template.push({
      label: TITLE,
      submenu: [{ label: `Quitter ${TITLE}`, accelerator: 'Command+Q', role: 'quit' }],
    });
  }
  template.push(
    {
      label: 'Fichier',
      submenu: [
        { label: 'Plein écran', accelerator: 'F11', click: toggleFullscreen },
        { type: 'separator' },
        { label: 'Quitter', accelerator: process.platform === 'darwin' ? 'Command+Q' : 'Alt+F4', role: 'quit' },
      ],
    },
    {
      label: 'Affichage',
      submenu: [{ label: 'Zoom désactivé', enabled: false }],
    },
  );
  return Menu.buildFromTemplate(template);
}

function lockNavigation(contents) {
  const block = (event) => event.preventDefault();
  contents.setWindowOpenHandler(() => ({ action: 'deny' }));
  contents.on('will-navigate', (event, url) => {
    if (!url.startsWith(`${ORIGIN}/`)) event.preventDefault();
  });
  contents.on('will-redirect', block);
  contents.on('will-attach-webview', block);
}

// Modes de vérification, activés uniquement par ces options de ligne de commande :
//   --screenshot <fichier.png>  capture la fenêtre après rendu puis quitte (code 0)
//   --selftest                  vérifie localStorage/isolation, affiche un JSON puis quitte
function cliValue(flag) {
  const i = process.argv.indexOf(flag);
  return i >= 0 ? process.argv[i + 1] || null : null;
}
const SCREENSHOT_FILE = cliValue('--screenshot');
const SELFTEST = process.argv.includes('--selftest');
const TEST_MODE = Boolean(SCREENSHOT_FILE) || SELFTEST;
const SETTLE_MS = 2500;

const SELFTEST_SCRIPT = `(async () => {
  const key = 'desktop-selftest-launches';
  const previous = Number(localStorage.getItem(key) || '0');
  localStorage.setItem(key, String(previous + 1));
  const missing = await fetch('/assets/__absent__.png').then((r) => r.status).catch(() => -1);
  return {
    origin: location.origin,
    launchesBefore: previous,
    launchesNow: Number(localStorage.getItem(key)),
    nodeExposed: typeof require !== 'undefined' || typeof process !== 'undefined',
    missingAssetStatus: missing,
    canvasCount: document.querySelectorAll('canvas').length,
    gameSaveKeys: Object.keys(localStorage).filter((k) => k !== key),
  };
})()`;

async function runTestMode(win) {
  try {
    await new Promise((r) => setTimeout(r, SETTLE_MS));
    if (SELFTEST) {
      const report = await win.webContents.executeJavaScript(SELFTEST_SCRIPT);
      process.stdout.write(`SELFTEST ${JSON.stringify(report)}\n`);
    }
    if (SCREENSHOT_FILE) {
      const image = await win.webContents.capturePage();
      const out = path.resolve(SCREENSHOT_FILE);
      nodeFs.writeFileSync(out, image.toPNG());
      const { width, height } = image.getSize();
      process.stdout.write(`SCREENSHOT ${out} ${width}x${height}\n`);
    }
    app.exit(0);
  } catch (err) {
    process.stderr.write(`Test mode failed: ${err && err.stack ? err.stack : err}\n`);
    app.exit(1);
  }
}

let mainWindow = null;

function createWindow() {
  const win = new BrowserWindow({
    useContentSize: true,
    width: 960,
    height: 720,
    minWidth: 480,
    minHeight: 360,
    resizable: true,
    fullscreenable: true,
    backgroundColor: '#000000',
    title: TITLE,
    show: false,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      webSecurity: true,
      devTools: DEVTOOLS_ALLOWED,
      spellcheck: false,
    },
  });
  mainWindow = win;
  win.on('closed', () => { mainWindow = null; });
  win.once('ready-to-show', () => win.show());
  // Le titre de la page ne doit pas remplacer le titre de la fenêtre.
  win.on('page-title-updated', (event) => event.preventDefault());
  // Le jeu gère sa propre mise à l'échelle : pas de zoom navigateur.
  win.webContents.setVisualZoomLevelLimits(1, 1);
  win.webContents.on('did-finish-load', () => win.webContents.setZoomFactor(1));
  lockNavigation(win.webContents);
  win.loadURL(`${ORIGIN}/index.html`);
  if (TEST_MODE) {
    win.webContents.once('did-finish-load', () => runTestMode(win));
    win.webContents.once('did-fail-load', (_e, code, desc) => {
      process.stderr.write(`Load failed: ${code} ${desc}\n`);
      app.exit(1);
    });
  }
  return win;
}

app.whenReady().then(() => {
  protocol.handle(SCHEME, handleRequest);
  // Aucune permission (caméra, micro, géoloc…) n'est jamais accordée.
  session.defaultSession.setPermissionRequestHandler((_wc, _perm, cb) => cb(false));
  Menu.setApplicationMenu(buildMenu(() => mainWindow));
  createWindow();
});

app.on('web-contents-created', (_e, contents) => lockNavigation(contents));
app.on('window-all-closed', () => app.quit());
