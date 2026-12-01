import { registerAppIpc } from './app'

/**
 * Registers every IPC handler. Called once, after `app.whenReady()` and before
 * the first window is created.
 *
 * New feature? Create `src/ipcs/<feature>.ts` with a `register<Feature>Ipc()`
 * function and call it here.
 */
export function registerIpcHandlers(): void {
  registerAppIpc()
}
