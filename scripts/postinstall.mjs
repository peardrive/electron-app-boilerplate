/**
 * Makes sure the Electron binary is downloaded.
 *
 * npm 11.20+ asks before running a dependency's install scripts, so `electron`'s
 * own postinstall (which fetches the ~100 MB binary) can be skipped — leaving
 * `npm run dev` failing with "Electron failed to install correctly".
 *
 * This project-level script always runs. `electron/install.js` exits
 * immediately when the binary is already there, so it costs nothing on repeat
 * installs.
 */
import { spawnSync } from 'node:child_process'
import { existsSync } from 'node:fs'

const installScript = 'node_modules/electron/install.js'

if (existsSync(installScript)) {
  const result = spawnSync(process.execPath, [installScript], { stdio: 'inherit' })
  if (result.status !== 0) process.exit(result.status ?? 1)
}
