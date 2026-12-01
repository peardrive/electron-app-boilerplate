import { useEffect, useState } from 'react'
import type { AppInfo } from '@shared/ipc'

/** Calls `window.api.getAppInfo()` once and reports the result. */
export function useAppInfo(): AppInfo | null {
  const [info, setInfo] = useState<AppInfo | null>(null)

  useEffect(() => {
    let cancelled = false

    window.api
      .getAppInfo()
      .then((next) => {
        if (!cancelled) setInfo(next)
      })
      .catch(() => {
        // The version line is decoration: if IPC fails, just don't show it.
      })

    return () => {
      cancelled = true
    }
  }, [])

  return info
}
