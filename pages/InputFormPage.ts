import { Page, Locator } from "@playwright/test";

export interface InputFormData {
  name: string;
  email: string;
  password: string;
  company: string;
  website: string;
  country: string;
  city: string;
  address1: string;
  address2: string;
  state: string;
  zip: string;
}

export class InputFormPage {
  readonly page: Page;
  readonly nameInput: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly companyInput: Locator;
  readonly websiteInput: Locator;
  readonly countrySelect: Locator;
  readonly cityInput: Locator;
  readonly address1Input: Locator;
  readonly address2Input: Locator;
  readonly stateInput: Locator;
  readonly zipInput: Locator;
  readonly submitButton: Locator;
  readonly errorMessage: Locator;
  readonly successMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    // Placeholder-based locators - matches the visible field labels in the assignment brief.
    this.nameInput = page.getByPlaceholder("Name", { exact: true });
    this.emailInput = page.getByPlaceholder("Email", { exact: true });
    this.passwordInput = page.getByPlaceholder("Password", { exact: true });
    this.companyInput = page.getByPlaceholder("Company", { exact: true });
    this.websiteInput = page.getByPlaceholder("Website", { exact: true });
    this.cityInput = page.getByPlaceholder("City", { exact: true });
    this.address1Input = page.getByPlaceholder("Address", { exact: true }).first();
    this.address2Input = page.getByPlaceholder("Address", { exact: true }).nth(1);
    this.stateInput = page.getByPlaceholder("State", { exact: true });
    this.zipInput = page.getByPlaceholder("Zip Code", { exact: true });

    // Role-based locators for the select and the submit button.
    this.countrySelect = page.locator("select").first();
    this.submitButton = page.getByRole("button", { name: "Submit", exact: true });

    // Text-based locators for validation/success feedback - resilient to markup/class changes.
    this.errorMessage = page.getByText("Please fill in the fields", { exact: false });
    this.successMessage = page.getByText(
      "Thanks for contacting us, we will get back to you shortly.",
      { exact: false }
    );
  }

  async submitEmpty() {
    await this.submitButton.click();
  }

  async fillForm(data: InputFormData) {
    await this.nameInput.fill(data.name);
    await this.emailInput.fill(data.email);
    await this.passwordInput.fill(data.password);
    await this.companyInput.fill(data.company);
    await this.websiteInput.fill(data.website);
    // Select by visible text, as required by the assignment brief.
    await this.countrySelect.selectOption({ label: data.country });
    await this.cityInput.fill(data.city);
    await this.address1Input.fill(data.address1);
    await this.address2Input.fill(data.address2);
    await this.stateInput.fill(data.state);
    await this.zipInput.fill(data.zip);
  }

  async submit() {
    await this.submitButton.click();
  }
}
