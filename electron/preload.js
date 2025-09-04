const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  navigate: (screen) => ipcRenderer.send('navigate', screen),
  onNavigate: (callback) => {
    ipcRenderer.on('navigate', (event, screen) => {
      callback(screen);
    });
  }
});