// electron/main.js
const { app, BrowserWindow } = require('electron');
const { setupButtons } = require('./gpio.js');
const path = require('path');

let mainWindow;

app.whenReady().then(() => {
  mainWindow = new BrowserWindow({
    width: 480,
    height: 320,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true
    }
  });

  const devServerURL = 'http://localhost:5173';
  mainWindow.loadURL(app.isPackaged
    ? `file://${path.join(__dirname, '../dist/index.html')}`
    : devServerURL
  );

  setupButtons((screen) => {
    console.log(`Button pressed: ${screen}`);
    mainWindow.webContents.send('navigate', screen);
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
