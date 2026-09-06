import test, { expect } from "../lambdatest-setup";
import { SeleniumPlaygroundPage } from "../pages/SeleniumPlaygroundPage";
import { InputFormPage } from "../pages/InputFormPage";

test.describe("Test Scenario 3 - Input Form Submit", () => {
  test("shows a validation error when empty, then submits successfully when filled", async ({ page }) => {
    const playground = new SeleniumPlaygroundPage(page);
    const inputForm = new InputFormPage(page);

    await test.step("Open the Selenium Playground and go to Input Form Submit", async () => {
      await playground.goto();
      await playground.openInputFormSubmit();
    });

    await test.step("Submit with no data and assert the validation error", async () => {
      await inputForm.submitEmpty();
      await expect(inputForm.errorMessage).toBeVisible();
    });

    await test.step("Fill in all required fields, selecting Country by visible text", async () => {
      await inputForm.fillForm({
        name: "Gayathri Sreelal",
        email: "gayathri.qa@example.com",
        password: "TestMu@2026",
        company: "Infotact Solutions",
        website: "https://example.com",
        country: "United States",
        city: "Kochi",
        address1: "123 Test Street",
        address2: "Near QA Park",
        state: "Kerala",
        zip: "682001",
      });
    });

    await test.step("Submit the completed form", async () => {
      await inputForm.submit();
    });

    await test.step("Validate the success message", async () => {
      await expect(inputForm.successMessage).toBeVisible();
    });
  });
});
