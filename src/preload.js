const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('vibe', {
  openRobloxUrl: (url) => ipcRenderer.invoke('launcher:open-url', url),
  getSystemInfo: () => ipcRenderer.invoke('launcher:system-info')
});
