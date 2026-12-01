# Pearkit Electron boilerplate

A minimal Electron + React + TypeScript app, styled with
[pearkit](https://github.com/peardrive/pearkit).

![The app running with the Dark theme](docs/screenshot.png)

**Documentation: [peardrive.github.io/pearkit/main](https://peardrive.github.io/pearkit/main)** —
start here for components, theme tokens and guides.

## Quick start

```bash
npm install
npm run dev
```

A plain OS window opens with a greeting. Edit a file in `src/` and the window updates without a
restart.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server + Electron, with hot reload. |
| `npm run typecheck` | TypeScript for the Node and renderer sides. |
| `npm run build` | Typecheck, then bundle into `out/`. |
| `npm test` | Build, then run the Playwright smoke test. |
| `npm run build:win` / `build:mac` / `build:linux` | Package installers into `release/`. |

## Structure

```
src/
  main/       Electron main process (app lifecycle, window)
  preload/    the only bridge between the page and Electron
  ipcs/       IPC handlers, one file per feature
  shared/     channel names and payload types
  renderer/   the React app (App.tsx, theme.ts, …)
tests/        Playwright smoke test
```

`src/main` and `src/preload` are built by electron-vite; `src/renderer` is a normal Vite + React
app. pearkit is wired in by `pearkit()` in `electron.vite.config.ts`, `pearkit/tailwind-preset` in
`tailwind.config.js`, and `pearkit/global.css` in `src/renderer/main.tsx`.

## Theming

`src/renderer/theme.ts` lists the three built-in themes (Dark, Light, System); `<ThemeProvider>` in
`App.tsx` applies the selected one, and the pill at the bottom switches between them. For your own
brand, pass a theme made with `createTheme(darkTheme, { colors: … })` instead of a name.

## Adding an IPC call

1. Add the channel and payload types to `src/shared/ipc.ts`, plus the method on `AppApi`.
2. Handle it in `src/ipcs/`, and register it in `src/ipcs/index.ts`.
3. Wrap it in `src/preload/index.ts`.
4. Call `window.api.yourMethod()` from the renderer.

Validate arguments in the handler: everything from the renderer is untrusted. Never expose
`ipcRenderer` itself.

## Packaging and releasing

`electron-builder.yml` builds a Windows NSIS installer, a Linux AppImage + deb, and an unsigned
macOS DMG + ZIP. `.github/workflows/release.yml` is a manual workflow that runs all three on GitHub
Actions and attaches them to a release tagged `v<version from package.json>`.

Before shipping, replace the placeholder identity in `package.json` and `electron-builder.yml`
(`appId`, `productName`, maintainer, copyright), and add an icon under `build/`.

## pearkit version

`package.json` installs pearkit from the `develop` branch:

```json
"pearkit": "github:peardrive/pearkit"
```

The lockfile pins the commit. Once the release is on `main`, switch and refresh the lockfile:

```bash
npm install "pearkit@github:peardrive/pearkit"
```

## License

see [LICENSE](LICENSE).
