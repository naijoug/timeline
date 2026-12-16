import { defineConfig, devices } from '@playwright/test';

const base = (process.env.TIMELINE_BASE_PATH || '').replace(/\/$/, '');
const label = base ? 'pages' : 'root';
export default defineConfig({
  testDir: './tests/browser',
  outputDir: `test-results/browser-${label}`,
  timeout: 45_000,
  // Keep the existing acceptance deadlines and complete dual-viewport coverage.
  globalTimeout: 420_000,
  expect: { timeout: 10_000 },
  // Test files use isolated contexts and per-test artifact paths. Keep local runs
  // serial; use two workers on CI without changing deadlines or test selection.
  workers: process.env.CI ? 2 : 1,
  retries: 0,
  reporter: [
    ['list'],
    ['json', { outputFile: `test-results/browser-${label}/results.json` }],
    ['./scripts/browser-runtime-reporter.mjs', { label, outputFile: `test-results/browser-${label}/runtime-diagnostics.ndjson` }],
  ],
  use: {
    baseURL: `http://127.0.0.1:4179${base}/`,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'off',
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 1000 } } },
    { name: 'mobile', use: { ...devices['iPhone 13'], defaultBrowserType: 'chromium', viewport: { width: 375, height: 812 } } },
  ],
  webServer: {
    command: 'node scripts/serve-built.mjs',
    url: `http://127.0.0.1:4179${base}/ai/`,
    reuseExistingServer: false,
    timeout: 15_000,
  },
});
