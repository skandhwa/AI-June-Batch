import type { Locator, Page } from '@playwright/test';

export class EditCustomerPage {
  readonly customerIdInput: Locator;
  readonly submitButton: Locator;
  readonly resetButton: Locator;
  readonly customerNameInput: Locator;
  readonly genderInput: Locator;
  readonly dateOfBirthInput: Locator;
  readonly addressInput: Locator;
  readonly cityInput: Locator;
  readonly stateInput: Locator;
  readonly pinInput: Locator;
  readonly mobileInput: Locator;
  readonly emailInput: Locator;

  constructor(private readonly page: Page) {
    this.customerIdInput = page.getByRole('textbox');
    this.submitButton = page.getByRole('button', { name: 'Submit' });
    this.resetButton = page.getByRole('button', { name: 'Reset' });
    this.customerNameInput = page.locator('input[name="name"]');
    this.genderInput = page.locator('input[name="gender"]');
    this.dateOfBirthInput = page.locator('#dob');
    this.addressInput = page.locator('textarea[name="addr"]');
    this.cityInput = page.locator('input[name="city"]');
    this.stateInput = page.locator('input[name="state"]');
    this.pinInput = page.locator('input[name="pinno"]');
    this.mobileInput = page.locator('input[name="telephoneno"]');
    this.emailInput = page.locator('input[name="emailid"]');
  }

  async open(): Promise<void> {
    await this.page.getByRole('link', { name: 'Edit Customer' }).click();
  }

  async findCustomer(customerId: string): Promise<void> {
    await this.customerIdInput.fill(customerId);
    await this.submitButton.click();
  }

  async updateAddress(address: string): Promise<void> {
    await this.addressInput.fill(address);
  }

  async submitUpdate() {
    const responsePromise = this.page.waitForResponse(response =>
      response.request().method() === 'POST' &&
      response.url().endsWith('/V4/manager/editCustomerPage.php'),
    );
    await this.submitButton.click();
    return responsePromise;
  }

  async openLookup(): Promise<void> {
    await this.page.goto('https://demo.guru99.com/V4/manager/EditCustomer.php');
  }
}
