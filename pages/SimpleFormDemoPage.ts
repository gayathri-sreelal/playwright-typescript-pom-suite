import { Page, Locator } from "@playwright/test";

export class SimpleFormDemoPage {
  readonly page: Page;
  readonly messageInput: Locator;
  readonly getCheckedValueButton: Locator;
  readonly displayedMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    // Locator strategy #2: placeholder text
    this.messageInput = page.getByPlaceholder("Please enter your Message");
    // Locator strategy #1 (role + accessible name) reused here for the button
    this.getCheckedValueButton = page.getByRole("button", { name: "Get Checked Value" });
    // Locator strategy #3: CSS id selector for the read-only output panel
    this.displayedMessage = page.locator("#message");
  }

   async enterMessage(message: string) {
    await this.messageInput.click();
    await this.messageInput.fill("");
    await this.messageInput.pressSequentially(message, { delay: 30 });
  
  }

  async clickGetCheckedValue() {
    await this.getCheckedValueButton.click();
  }

  async getDisplayedMessageText(): Promise<string> {
    return (await this.displayedMessage.textContent())?.trim() ?? "";
  }
}
