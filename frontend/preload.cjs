const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('desktop', {
  getVersion: () => ipcRenderer.invoke('app-version'),
  openLink: (url) => ipcRenderer.invoke('open-link', url),
});
