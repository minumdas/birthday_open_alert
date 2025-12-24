import { app, BrowserWindow, dialog } from 'electron';
import path from 'path';
import { fileURLToPath } from 'url';

// Handle creating/removing shortcuts on Windows when installing/uninstalling.
if (await import('electron-squirrel-startup').then(m => m.default).catch(() => false)) {
    app.quit();
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Error handler for uncaught exceptions
process.on('uncaughtException', (error) => {
    dialog.showErrorBox('Application Error', error.stack || error.message);
    app.quit();
});


function createWindow() {
    const win = new BrowserWindow({
        width: 1200,
        height: 800,
        webPreferences: {
            nodeIntegration: true,
            contextIsolation: false, // For simple apps, this is easier. For production security, contextIsolation: true + preload is better.
            // Given the requirements are simple (load excel), we might not even need Node integration in the renderer if using standard HTML5 File API.
            // But keeping it enabled just in case we need to expand.
        },
    });

    if (!app.isPackaged) {
        win.loadURL('http://localhost:5173');
        // win.webContents.openDevTools();
    } else {
        win.loadFile(path.join(__dirname, '../dist/index.html'));
    }
}

app.whenReady().then(() => {
    createWindow();

    app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) {
            createWindow();
        }
    });
});

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit();
    }
});
