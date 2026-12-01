import { app, ipcMain } from 'electron'
import { IPC, type AppInfo } from '@shared/ipc'

/** `app:get-info` — the renderer asks for versions and platform details. */
export function registerAppIpc(): void {
  ipcMain.handle(IPC.appInfo, (): AppInfo => {
    return {
      name: app.getName(),
      version: app.getVersion(),
      electron: process.versions.electron,
      chrome: process.versions.chrome,
      node: process.versions.node,
      platform: process.platform,
      arch: process.arch,
    }
  })
}
