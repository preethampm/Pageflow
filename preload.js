// preload.js (ESM)
import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('api', {
    openFile: (path) => ipcRenderer.invoke('open-file', path),
    readFile: (path) => ipcRenderer.invoke('read-file', path)
});
