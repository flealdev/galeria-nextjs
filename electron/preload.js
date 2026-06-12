const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  getAlbums: () => ipcRenderer.invoke('get-albums'),
  getPhotosInAlbum: (albumName) => ipcRenderer.invoke('get-photos', albumName),
  getAlbumCover: (albumName) => ipcRenderer.invoke('get-cover', albumName),
  toggleFullscreen: () => ipcRenderer.invoke('toggle-fullscreen')
});
