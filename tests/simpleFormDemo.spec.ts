import test, { expect } from "../lambdatest-setup";
import { SeleniumPlaygroundPage } from "../pages/SeleniumPlaygroundPage";
import { SimpleFormDemoPage } from "../pages/SimpleFormDemoPage";

test.describe("Test Scenario 1 - Simple Form Demo", () => {
  test("entered message is echoed back under 'Your Message:'", async ({ page }) => {
    const playground = new SeleniumPlaygroundPage(page);
    const simpleForm = new SimpleFormDemoPage(page);
    const messageToSend = "Welcome to TestMu AI";

    await test.step("Open the Selenium Playground and go to Simple Form Demo", async () => {
      await playground.goto();
      await playground.openSimpleFormDemo();
    });

    await test.step("URL contains 'simple-form-demo'", async () => {
      await expect(page).toHaveURL(/simple-form-demo/);
    });

    await test.step("Enter the message and click 'Get Checked Value'", async () => {
      await simpleForm.enterMessage(messageToSend);
      await simpleForm.clickGetCheckedValue();
    });

    await test.step("Validate the same message is shown under 'Your Message:'", async () => {
      await expect(simpleForm.displayedMessage).toHaveText(messageToSend);
    });
  });
});
