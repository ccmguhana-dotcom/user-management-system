const { app, BrowserWindow, ipcMain, shell } = require('electron');
const path = require('path');

ipcMain.handle('app-version', () => app.getVersion());
ipcMain.handle('open-link', (event, url) => {
    if (typeof url === 'string' && /^https?:\/\//i.test(url)) {
        return shell.openExternal(url);
    }
    return null;
});

function createWindow() {
    const win = new BrowserWindow({
        width: 1200,
        height: 800,
        webPreferences: {
            contextIsolation: true,
            preload: path.join(__dirname, 'preload.cjs'),
        },
    });
    win.loadFile(path.join(__dirname, 'dist', 'index.html'));
}

app.whenReady().then(() => {
    createWindow();
    app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) createWindow();
    });
});

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit();
});