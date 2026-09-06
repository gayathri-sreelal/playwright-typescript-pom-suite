import { Page, Locator, expect } from "@playwright/test";

/**
 * The "Default value 15" slider is an HTML5 <input type="range">.
 * Range inputs can't reliably be "typed" into or dragged pixel-by-pixel
 * across environments/screen sizes, so the robust, cross-browser way to
 * set an exact value is: focus the slider, read its current value, then
 * press ArrowRight/ArrowLeft the exact number of times needed to reach
 * the target - each key press moves the value by the slider's step (1).
 */
export class SliderDemoPage {
  readonly page: Page;
  readonly slider15: Locator;
  readonly slider15Value: Locator;

  constructor(page: Page) {
    this.page = page;
    // Locator strategy #4: XPath, anchored on the visible "Default value 15" label
    this.slider15 = page.locator(
      "xpath=//p[contains(normalize-space(.),'Default value 15')]/following-sibling::input[@type='range'][1]"
    );
    this.slider15Value = page.locator(
      "xpath=//p[contains(normalize-space(.),'Default value 15')]/following-sibling::*[self::span or self::output][1]"
    );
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
    return (await this.slider15Value.textContent())?.trim() ?? "";
  }
}
