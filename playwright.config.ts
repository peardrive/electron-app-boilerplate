import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './tests',
  // One Electron app at a time.
  fullyParallel: false,
  workers: 1,
  timeout: 60_000,
  expect: { timeout: 10_000 },
  reporter: process.env.CI ? [['github'], ['list']] : [['list']],
})
