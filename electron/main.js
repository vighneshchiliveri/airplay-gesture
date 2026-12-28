const { app, BrowserWindow, protocol, net, session, ipcMain, shell } = require('electron');
const path = require('path'), { pathToFileURL } = require('url');
// Serve files over app:// so modules and wasm load correctly
protocol.registerSchemesAsPrivileged([{ scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true } }]);
app.whenReady().then(() => {
  const root = path.join(__dirname, '..', 'www');
  protocol.handle('app', req => net.fetch(pathToFileURL(path.join(root, path.normalize(decodeURIComponent(new URL(req.url).pathname)))).toString()));
  session.defaultSession.setPermissionRequestHandler((wc, permission, done) => done(['media', 'fullscreen'].includes(permission)));
  const win = new BrowserWindow({ width: 1225, height: 860, backgroundColor: '#050606', autoHideMenuBar: true, webPreferences: { preload: path.join(__dirname, 'preload.js') } });
  ipcMain.on('fullscreen', (e, on) => win.setFullScreen(!!on));
  // Downloads open in the normal browser
  win.webContents.setWindowOpenHandler(({ url }) => { if (url.startsWith('https://github.com/')) shell.openExternal(url); return { action: 'deny' }; });
  win.loadURL('app://local/index.html');
});
app.on('window-all-closed', () => app.quit());
