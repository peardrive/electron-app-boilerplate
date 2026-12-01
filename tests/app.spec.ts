/// <reference lib="dom" />
import { _electron as electron, expect, test } from '@playwright/test'

/**
 * Smoke test: the app starts, opens a window and renders something.
 *
 * It deliberately does not look at any copy, component or layout, so changing
 * the screen never breaks it. Run `npm test` (it builds first).
 */
test('the app window loads', async () => {
  const app = await electron.launch({
    args: ['.'],
    // Never reach for a dev server, even if one happens to be running.
    env: { ...process.env, ELECTRON_RENDERER_URL: '' },
  })

  try {
    const window = await app.firstWindow()
    await window.waitForLoadState('domcontentloaded')

    // React has rendered when #root has at least one child.
    await window.waitForFunction(() => {
      const root = document.getElementById('root')
      return root !== null && root.childElementCount > 0
    })

    expect(app.windows().length).toBeGreaterThan(0)
  } finally {
    await app.close()
  }
})
