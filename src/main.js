const { app, BrowserWindow, ipcMain, shell } = require('electron');
const path = require('node:path');
const os = require('node:os');

function createWindow() {
  const win = new BrowserWindow({
    width: 1240,
    height: 780,
    minWidth: 980,
    minHeight: 640,
    backgroundColor: '#080b12',
    title: 'VibeOfRoblox',
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });
  win.loadFile(path.join(__dirname, 'index.html'));
}

app.whenReady().then(() => {
  ipcMain.handle('launcher:open-url', async (_event, url) => {
    if (typeof url !== 'string' || !/^https:\/\/(www\.)?roblox\.com\//i.test(url)) {
      throw new Error('Only official Roblox web links are allowed.');
    }
    await shell.openExternal(url);
    return true;
  });
  ipcMain.handle('launcher:system-info', () => ({
    platform: process.platform,
    memoryTotal: os.totalmem(),
    memoryFree: os.freemem(),
    cpu: os.cpus()[0]?.model || 'Unknown',
    uptime: os.uptime()
  }));
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
