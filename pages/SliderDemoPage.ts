import { Page, Locator, expect } from "@playwright/test";

/**
 * The "Default value 15" slider is a native <input type="range">, which
 * exposes an implicit ARIA role of "slider" (that's why getByRole("slider")
 * finds it) - but native range inputs do NOT expose their value via an
 * "aria-valuenow" HTML attribute, so we read/assert its value the normal
 * way: inputValue() / toHaveValue().
 *
 * Range inputs can't be dragged reliably by pixel offset across different
 * screen sizes/browsers, so the robust, cross-browser way to set an exact
 * value is: focus the slider, read its current value, then press
 * ArrowRight/ArrowLeft the exact number of times needed to reach the target.
 */
export class SliderDemoPage {
  readonly page: Page;
  readonly slider15: Locator;

  constructor(page: Page) {
    this.page = page;

    // Find the "Default value 15" heading, then scope into the container
    // right after it, which holds the actual <input type="range">.
    const container = page
      .getByRole("heading", { name: "Default value 15" })
      .locator("xpath=following-sibling::*[1]");

    this.slider15 = container.getByRole("slider");
  }

  async dragToValue(targetValue: number) {
    await this.slider15.scrollIntoViewIfNeeded();
    await this.slider15.focus();

    const currentValue = Number(await this.slider15.inputValue());
    const steps = targetValue - currentValue;
    const key = steps >= 0 ? "ArrowRight" : "ArrowLeft";

    for (let i = 0; i < Math.abs(steps); i++) {
      await this.slider15.press(key);
    }

    await expect(this.slider15).toHaveValue(String(targetValue));
  }

  async getDisplayedRangeValue(): Promise<string> {
    return this.slider15.inputValue();
  }
}