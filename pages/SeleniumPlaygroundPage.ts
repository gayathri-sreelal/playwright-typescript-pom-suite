import { Page, Locator } from "@playwright/test";

const PLAYGROUND_URL = "https://www.testmuai.com/selenium-playground/";

export class SeleniumPlaygroundPage {
  readonly page: Page;
  readonly simpleFormDemoLink: Locator;
  readonly dragDropSlidersLink: Locator;
  readonly inputFormSubmitLink: Locator;

  constructor(page: Page) {
    this.page = page;
    // Locator strategy #1: accessible role + name (works for any <a> text)
    this.simpleFormDemoLink = page.getByRole("link", { name: "Simple Form Demo", exact: true });
    this.dragDropSlidersLink = page.getByRole("link", { name: "Drag & Drop Sliders", exact: true });
    this.inputFormSubmitLink = page.getByRole("link", { name: "Input Form Submit", exact: true });
  }

  async goto() {
    await this.page.goto(PLAYGROUND_URL);
  }

  async openSimpleFormDemo() {
    await this.simpleFormDemoLink.click();
  }

  async openDragDropSliders() {
    await this.dragDropSlidersLink.click();
  }

  async openInputFormSubmit() {
    await this.inputFormSubmitLink.click();
  }
}
