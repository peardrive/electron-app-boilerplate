import { resolve } from 'node:path'
import { defineConfig } from 'electron-vite'
import { pearkit } from 'pearkit/vite'

/**
 * Three builds in one config:
 *   main     → out/main      (Node, CommonJS)
 *   preload  → out/preload   (Node, CommonJS, injected into the renderer)
 *   renderer → out/renderer  (the React app; pearkit() wires NativeWind + react-native-web)
 */
export default defineConfig({
  main: {
    resolve: { alias: { '@shared': resolve(__dirname, 'src/shared') } },
    build: {
      rollupOptions: { input: { index: resolve(__dirname, 'src/main/index.ts') } },
    },
  },
  preload: {
    resolve: { alias: { '@shared': resolve(__dirname, 'src/shared') } },
    build: {
      rollupOptions: { input: { index: resolve(__dirname, 'src/preload/index.ts') } },
    },
  },
  renderer: {
    root: resolve(__dirname, 'src/renderer'),
    resolve: { alias: { '@shared': resolve(__dirname, 'src/shared') } },
    plugins: [pearkit()],
    build: {
      rollupOptions: { input: { index: resolve(__dirname, 'src/renderer/index.html') } },
    },
  },
})
