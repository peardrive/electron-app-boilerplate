import { app, BrowserWindow, shell } from 'electron'
import path from 'node:path'

/** Creates the app window and loads the dev server (dev) or the built files (production). */
export function createMainWindow(): BrowserWindow {
  const win = new BrowserWindow({
    width: 900,
    height: 620,
    minWidth: 640,
    minHeight: 480,
    show: false,
    backgroundColor: '#09080d',
    webPreferences: {
      preload: path.join(__dirname, '../preload/index.js'),
      contextIsolation: true,
      sandbox: true,
    },
  })

  // Show only once the first frame is painted — no white flash on startup.
  win.once('ready-to-show', () => {
    win.show()
  })

  // Links open in the user's real browser, never in a second Electron window.
  win.webContents.setWindowOpenHandler(({ url }) => {
    void shell.openExternal(url)
    return { action: 'deny' }
  })

  const devServerUrl = process.env.ELECTRON_RENDERER_URL
  if (!app.isPackaged && devServerUrl) {
    void win.loadURL(devServerUrl)
  } else {
    void win.loadFile(path.join(__dirname, '../renderer/index.html'))
  }

  return win
}
