import test, { expect } from "../lambdatest-setup";
import { SeleniumPlaygroundPage } from "../pages/SeleniumPlaygroundPage";
import { SliderDemoPage } from "../pages/SliderDemoPage";

test.describe("Test Scenario 2 - Drag & Drop Sliders", () => {
  test("dragging the 'Default value 15' slider to 95 updates the range value", async ({ page }) => {
    const playground = new SeleniumPlaygroundPage(page);
    const sliderDemo = new SliderDemoPage(page);

    await test.step("Open the Selenium Playground and go to Drag & Drop Sliders", async () => {
      await playground.goto();
      await playground.openDragDropSliders();
      // Confirm navigation landed on the sliders page. If the exact slug differs
      // from your run, swap this for the URL pattern you see locally, e.g.
      // await expect(page).toHaveURL(/drag-drop-range-sliders/);
      await expect(page.getByRole("heading", { name: "Slider Demo" })).toBeVisible();
    });

    await test.step("Drag the 'Default value 15' slider until it reads 95", async () => {
      await sliderDemo.dragToValue(95);
    });

    await test.step("Validate the range value shows 95", async () => {
      expect(await sliderDemo.getDisplayedRangeValue()).toBe("95");
    });
  });
});
