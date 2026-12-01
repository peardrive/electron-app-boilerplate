import { contextBridge, ipcRenderer } from 'electron'
import { IPC, type AppApi, type AppInfo } from '@shared/ipc'

/**
 * The only bridge between the page and Electron.
 *
 * Each function is a narrow, typed wrapper — `ipcRenderer` itself is never
 * exposed, so the page can only do what is listed here.
 */
const api: AppApi = {
  getAppInfo: () => ipcRenderer.invoke(IPC.appInfo) as Promise<AppInfo>,
}

contextBridge.exposeInMainWorld('api', api)
