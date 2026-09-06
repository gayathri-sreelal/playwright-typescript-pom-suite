# Playwright 101 Certification — Round 2 Coding Assignment

Playwright + TypeScript automation for the three test scenarios on
[TestMu AI's Selenium Playground](https://www.testmuai.com/selenium-playground/),
built with a Page Object Model and wired to run in parallel on TestMu AI's
cloud grid.

## Project structure

```
.
├── pages/                     # Page Object Model
│   ├── SeleniumPlaygroundPage.ts
│   ├── SimpleFormDemoPage.ts
│   ├── SliderDemoPage.ts
│   └── InputFormPage.ts
├── tests/
│   ├── simpleFormDemo.spec.ts     # Scenario 1
│   ├── dragDropSlider.spec.ts     # Scenario 2
│   └── inputFormSubmit.spec.ts    # Scenario 3
├── lambdatest-setup.ts         # Fixture that routes `page` through TestMu AI's cloud grid
├── playwright.config.ts        # Local + cloud project definitions
└── package.json
```

**Locators used across the suite (3+ strategies, as required):** accessible
role + name (`getByRole`), placeholder text (`getByPlaceholder`), CSS id
selector (`page.locator('#message')`), XPath (slider), and text content
(`getByText` for validation/success banners).

## 1. Install dependencies

```bash
npm install
npx playwright install --with-deps
```

## 2. Run locally first (uses no TestMu AI minutes)

```bash
npm run test:local
```

This runs all three scenarios in a local Chromium browser so you can fix any
selector mismatches before spending cloud minutes. Selenium Playground demo
pages occasionally tweak their markup — if a locator doesn't match, open the
page with `npx playwright codegen https://www.testmuai.com/selenium-playground/`
and adjust the relevant `pages/*.ts` file; the test specs themselves won't
need to change.

## 3. Set your TestMu AI credentials

Get your **Username** and **Access Key** from your TestMu AI profile (same
account you used to sign up for the certification), then set them as
environment variables:

```bash
# macOS/Linux
export LT_USERNAME="your_testmuai_username"
export LT_ACCESS_KEY="your_testmuai_access_key"

# Windows (cmd)
set LT_USERNAME=your_testmuai_username
set LT_ACCESS_KEY=your_testmuai_access_key
```

## 4. Run on the TestMu AI cloud grid (required for submission)

```bash
npm run test:cloud
```

This runs all three scenarios in **parallel** on two browser/OS combinations:

- `chrome:latest` on **Windows 10**
- `pw-firefox:latest` on **macOS Catalina**

Both projects are defined in `playwright.config.ts` — add more by copying the
project block with a different `"<browser>:<version>:<platform>@lambdatest"`
name if you want extra coverage.

Network logs, video recording, and console logs are enabled on every cloud
run via `LT:Options` in `lambdatest-setup.ts` (`network`, `video`, `console:
true`); screenshots and traces are captured for every run through
`playwright.config.ts` (`screenshot: 'on'`, `trace: 'on'`). Cross-check these
against the [Desired Capabilities Generator](https://www.testmuai.com/capabilities-generator)
before your final run to make sure nothing was missed.

## 5. Find your Test Session IDs

After a cloud run, open the
[TestMu AI Web Automation Dashboard](https://www.testmuai.com/login/?redirectTo=https://automation.lambdatest.com/build)
→ your build → each session shown there has a **Test Session ID**. Copy the
IDs for all sessions from your final run for the exam portal submission.

## 6. Submit

1. Push this project to a **private** GitHub repository.
2. Share the repository privately with `admin@testmuaicertifications.com`.
3. Submit the GitHub repo URL + the Test Session IDs from step 5 on the exam
   portal, within 36 hours of the deadline.

## Notes on approach

- **Scenario 2 (slider):** HTML range sliders can't be dragged reliably by
  pixel offset across different screen sizes/browsers, so the slider is
  focused and moved with `ArrowRight`/`ArrowLeft` key presses — the number of
  presses is computed from the slider's current value to the target (95),
  which is deterministic and cloud-grid-friendly.
- **Scenario 3 (form):** the country dropdown is selected by visible label
  text (`selectOption({ label: ... })`), matching the assignment's
  instruction to select "using the text property" rather than the option's
  underlying value.
- Each spec uses `test.step()` so the TestMu AI dashboard and the local HTML
  report both show a clear step-by-step breakdown of what ran.
