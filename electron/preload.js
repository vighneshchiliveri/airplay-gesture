const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('desktop', { fullscreen: on => ipcRenderer.send('fullscreen', on) });
