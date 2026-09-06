import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  timeout: 60_000,
  expect: { timeout: 10_000 },
  fullyParallel: true,
  retries: 1,
  reporter: [["list"], ["html", { open: "never" }]],

  use: {
    baseURL: "https://www.testmuai.com",
    trace: "on",
    video: "on",
    screenshot: "on",
    actionTimeout: 15_000,
  },

  projects: [
    // Run locally on your machine while developing (fast feedback, no cloud minutes used).
    {
      name: "chromium-local",
      use: { ...devices["Desktop Chrome"] },
    },

    // ---- TestMu AI cloud grid projects (required for submission) ----
    // Project name format: "<browserName>:<browserVersion>:<platform>@lambdatest"
    // The `lambdatest-setup.ts` fixture parses this name and opens the page
    // on TestMu AI's grid with that exact browser/OS combination.
    // Run both together in parallel with: npm run test:cloud
    {
      name: "chrome:latest:Windows 10@lambdatest",
      use: {},
    },
    {
      name: "pw-firefox:latest:macOS Catalina@lambdatest",
      use: {},
    },
  ],
});
