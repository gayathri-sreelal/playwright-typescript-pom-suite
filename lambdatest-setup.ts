/**
 * TestMu AI (formerly LambdaTest) cloud grid fixture.
 *
 * Import `test` from this file (instead of `@playwright/test`) in spec files.
 * When the active Playwright project name contains "@lambdatest", the `page`
 * fixture is routed through the TestMu AI cloud grid via chromium.connect()
 * over CDP, with the requested browser/OS combination and desired
 * capabilities (network logs, video, console logs) enabled.
 *
 * When running a plain local project (e.g. "chromium-local"), tests fall
 * back to a normal local browser - no cloud grid, no credentials required.
 */
import * as base from "@playwright/test";
import path from "path";
import { chromium } from "playwright";

// Base TestMu AI desired capabilities.
// Screenshots are captured automatically by Playwright's own config
// (see playwright.config.ts -> use.screenshot), on top of these.
const capabilities: Record<string, any> = {
  browserName: "Chrome", // Allowed: Chrome, MicrosoftEdge, pw-chromium, pw-firefox, pw-webkit
  browserVersion: "latest",
  "LT:Options": {
    platform: "Windows 10",
    build: "Playwright 101 Certification - Round 2",
    name: "Playwright 101 Assignment",
    user: process.env.LT_USERNAME,
    accessKey: process.env.LT_ACCESS_KEY,
    network: true, // network logs
    video: true, // video recording
    console: true, // console logs
    tunnel: false, // set true + tunnelName if the AUT were hosted locally
  },
};

/**
 * Playwright project names for cloud runs follow the pattern:
 *   "<browserName>:<browserVersion>:<platform>@lambdatest"
 * e.g. "chrome:latest:Windows 10@lambdatest" or "pw-firefox:latest:macOS Catalina@lambdatest"
 * This lets playwright.config.ts declare each browser/OS combination as its
 * own project so `npx playwright test` runs them in parallel.
 */
function modifyCapabilities(configName: string, testName: string) {
  const config = configName.split("@lambdatest")[0];
  const [browserName, browserVersion, platform] = config.split(":");
  capabilities.browserName = browserName || capabilities.browserName;
  capabilities.browserVersion = browserVersion || capabilities.browserVersion;
  capabilities["LT:Options"].platform = platform || capabilities["LT:Options"].platform;
  capabilities["LT:Options"].name = testName;
}

function getErrorMessage(obj: any, keys: string[]) {
  return keys.reduce((o, key) => (o && typeof o === "object" ? o[key] : undefined), obj);
}

const test = base.test.extend<{}>({
  page: async ({ page }, use, testInfo) => {
    const fileName = testInfo.file.split(path.sep).pop() as string;

    if (testInfo.project.name.match(/@lambdatest/)) {
      modifyCapabilities(testInfo.project.name, `${testInfo.title} - ${fileName}`);

      const browser = await chromium.connect({
        wsEndpoint: `wss://cdp.lambdatest.com/playwright?capabilities=${encodeURIComponent(
          JSON.stringify(capabilities)
        )}`,
      });

      const cloudPage = await browser.newPage(testInfo.project.use);
      await use(cloudPage);

      const testStatus = {
        action: "setTestStatus",
        arguments: {
          status: testInfo.status,
          remark: getErrorMessage(testInfo, ["error", "message"]) || "",
        },
      };
      await cloudPage.evaluate(() => {}, `lambdatest_action: ${JSON.stringify(testStatus)}`);
      await cloudPage.close();
      await browser.close();
    } else {
      // Local run - use Playwright's normal local browser fixture.
      await use(page);
    }
  },
});

export default test;
export const expect = base.expect;
