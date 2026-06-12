const { app, BrowserWindow, protocol, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');
const electronServe = require('electron-serve');
const serve = electronServe.default || electronServe;

const isDev = !app.isPackaged;

// Serve Next.js static export folder in production
const loadURL = serve({ directory: 'out' });

// The photos folder is sibling to the 'galeria' folder
const PHOTOS_DIR = path.resolve(app.getAppPath(), '../fotos');
const IGNORED_FOLDERS = ['galeria', '.git', 'node_modules'];

function getAlbums() {
  try {
    if (!fs.existsSync(PHOTOS_DIR)) return [];
    const entries = fs.readdirSync(PHOTOS_DIR, { withFileTypes: true });
    
    const validExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp'];
    const hasLoosePhotos = entries.some(entry => {
      if (entry.isFile()) {
        const ext = path.extname(entry.name).toLowerCase();
        return validExtensions.includes(ext);
      }
      return false;
    });

    const albums = entries
      .filter(entry => entry.isDirectory())
      .filter(entry => !IGNORED_FOLDERS.includes(entry.name))
      .map(entry => entry.name)
      .sort();
      
    if (hasLoosePhotos) {
      albums.unshift('Fotos soltas');
    }
    
    return albums;
  } catch (error) {
    console.error('Error reading albums directory:', error);
    return [];
  }
}

function getPhotosInAlbum(albumName) {
  try {
    const isLoose = albumName === 'Fotos soltas';
    const albumPath = isLoose ? PHOTOS_DIR : path.join(PHOTOS_DIR, albumName);
    
    if (!albumPath.startsWith(PHOTOS_DIR)) return [];
    if (!fs.existsSync(albumPath)) return [];
    
    const entries = fs.readdirSync(albumPath, { withFileTypes: true });
    const validExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp'];
    
    return entries
      .filter(entry => entry.isFile())
      .filter(entry => {
        const ext = path.extname(entry.name).toLowerCase();
        return validExtensions.includes(ext);
      })
      .map(entry => ({
        name: entry.name,
        relativePath: isLoose ? entry.name : `${albumName}/${entry.name}`,
      }))
      .sort((a, b) => a.name.localeCompare(b.name));
  } catch (error) {
    console.error(`Error reading photos in album ${albumName}:`, error);
    return [];
  }
}

function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 1280,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
    show: false,
  });

  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
  });

  if (isDev) {
    // Wait for Next.js to start in dev mode
    mainWindow.loadURL('http://localhost:3000');
    mainWindow.webContents.openDevTools();
  } else {
    loadURL(mainWindow);
  }
}

app.whenReady().then(() => {
  // Register custom protocol for images
  protocol.registerFileProtocol('local-media', (request, callback) => {
    const url = request.url.replace('local-media://', '');
    try {
      const decodedUrl = decodeURIComponent(url);
      const absolutePath = path.normalize(path.join(PHOTOS_DIR, decodedUrl));
      
      if (absolutePath.startsWith(PHOTOS_DIR)) {
        callback({ path: absolutePath });
      } else {
        callback({ error: -2 }); // Access Denied
      }
    } catch (error) {
      console.error(error);
      callback({ error: -2 });
    }
  });

  // IPC Handlers
  ipcMain.handle('get-albums', () => getAlbums());
  ipcMain.handle('get-photos', (event, albumName) => getPhotosInAlbum(albumName));
  ipcMain.handle('get-cover', (event, albumName) => {
    const photos = getPhotosInAlbum(albumName);
    return photos.length > 0 ? photos[0].relativePath : null;
  });

  // Fullscreen Handler
  ipcMain.handle('toggle-fullscreen', (event) => {
    const webContents = event.sender;
    const win = BrowserWindow.fromWebContents(webContents);
    if (win) {
      const isFullScreen = win.isFullScreen();
      win.setFullScreen(!isFullScreen);
      return !isFullScreen;
    }
    return false;
  });

  createWindow();

  app.on('activate', function () {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', function () {
  if (process.platform !== 'darwin') app.quit();
});
