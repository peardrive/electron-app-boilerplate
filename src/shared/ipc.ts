/**
 * IPC contracts shared by the main process, the preload script and the renderer.
 *
 * Keep channel names and payload types here so all three sides always agree.
 * Adding a feature? Add its channel here first, then the handler in src/ipcs/,
 * then the function in src/preload/index.ts.
 */

export const IPC = {
  /** Renderer asks for app/version info (request → response). */
  appInfo: 'app:get-info',
} as const

/** What the main process reports about the running app. */
export interface AppInfo {
  name: string
  version: string
  electron: string
  chrome: string
  node: string
  platform: string
  arch: string
}

/**
 * The API the preload script puts on `window.api`.
 * The renderer never touches `ipcRenderer` directly.
 */
export interface AppApi {
  getAppInfo(): Promise<AppInfo>
}
