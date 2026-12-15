'use strict';
const { app, BrowserWindow } = require('electron');
const path = require('node:path');

function createWindow() {
  const win = new BrowserWindow({
    useContentSize: true,
    width: 960,
    height: 720,
    backgroundColor: '#000000',
    title: 'Marseille, 1198',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });
  win.loadURL('about:blank');
}

app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());
