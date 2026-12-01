import type { AppApi } from '@shared/ipc'

declare global {
  interface Window {
    /** Exposed by src/preload/index.ts. */
    api: AppApi
  }
}

export {}
