import { defineConfig, devices } from '@playwright/test'

const PORT = 3100

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: 'retain-on-failure',
  },
  projects: [
    {
      name: 'escritorio',
      use: {
        ...devices['Desktop Chrome'],
        viewport: { width: 1440, height: 900 },
        // Para usar un Chromium ya instalado: PLAYWRIGHT_CHANNEL=msedge pnpm test
        channel: process.env.PLAYWRIGHT_CHANNEL,
      },
    },
    { name: 'iphone', use: devices['iPhone 15'], testIgnore: '**/*.unit.spec.ts' },
  ],
  webServer: {
    command: `npx next start --port ${PORT}`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: !process.env.CI,
    // Sin clave, el formulario falla a propósito: los tests nunca envían correo.
    env: { RESEND_API_KEY: '' },
  },
})
