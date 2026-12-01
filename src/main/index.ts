import { app, BrowserWindow } from 'electron'
import { registerIpcHandlers } from '../ipcs'
import { createMainWindow } from './window'

app.whenReady().then(() => {
  registerIpcHandlers()
  createMainWindow()

  // macOS: clicking the dock icon re-opens a window when none are left.
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createMainWindow()
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})
