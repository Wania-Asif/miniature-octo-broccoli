const { contextBridge, ipcRenderer } = require('electron');

// Expose protected methods to renderer process
contextBridge.exposeInMainWorld('electronAPI', {
  saveFile: (data) => ipcRenderer.invoke('save-file', data),
  openFile: () => ipcRenderer.invoke('open-file'),
  exportImage: (dataUrl) => ipcRenderer.invoke('export-image', dataUrl),
  exportPDF: (data) => ipcRenderer.invoke('export-pdf', data),
  platform: process.platform
});
