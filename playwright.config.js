import { defineConfig, devices } from '@playwright/test'

// The demo page in a real browser: `npm run check:browser`. `npm test` has no WebGL and draws nothing.
const url = 'http://localhost:4199'

export default defineConfig({
  testDir: 'browser',
  testMatch: '*.check.js',
  forbidOnly: !!process.env.CI,
  use: { ...devices['Desktop Chrome'], baseURL: url },
  webServer: {
    command: 'npm run demo:build && npx vite preview --config demo/vite.config.js --port 4199 --strictPort',
    url,
    reuseExistingServer: false,
  },
})
