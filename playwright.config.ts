import { defineConfig, devices } from '@playwright/test';

// Browser tests run against the production build served by `astro preview`.
export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  // The dev machine is slow: many parallel Chromium instances starve each other
  // and heavy tests (axe scans) hit the timeout. Fewer workers + one retry keep
  // the suite reliable; assertions are unaffected — a real violation fails both attempts.
  workers: 2,
  retries: 1,
  reporter: 'list',
  // Generous per-test budget: browser setup and image loading on a loaded
  // machine can exceed the 30s default. Assertions are unaffected.
  timeout: 60_000,
  use: {
    baseURL: 'http://localhost:4321',
    locale: 'ru-RU',
    // Reduced motion turns off CSS smooth scrolling (global.css), which otherwise
    // animates Playwright's internal scroll-into-view and makes hit tests race
    // the animation — the source of flaky "intercepts pointer events" retries.
    reducedMotion: 'reduce',
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
  webServer: {
    command: 'npm run preview -- --port 4321',
    url: 'http://localhost:4321',
    reuseExistingServer: true,
    timeout: 60_000,
  },
});
