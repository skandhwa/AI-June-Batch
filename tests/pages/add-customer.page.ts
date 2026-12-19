import type { Locator, Page } from '@playwright/test';

export interface CustomerDetails {
  name: string;
  gender: 'male' | 'female';
  dateOfBirth: string;
  address: string;
  city: string;
  state: string;
  pin: string;
  mobile: string;
  email: string;
  password: string;
}

export class AddCustomerPage {
  readonly customerNameInput: Locator;
  readonly genderMale: Locator;
  readonly genderFemale: Locator;
  readonly dateOfBirthInput: Locator;
  readonly addressInput: Locator;
  readonly cityInput: Locator;
  readonly stateInput: Locator;
  readonly pinInput: Locator;
  readonly mobileInput: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;
  readonly resetButton: Locator;

  constructor(private readonly page: Page) {
    this.customerNameInput = page.locator('input[name="name"]');
    this.genderMale = page.getByRole('radio').nth(0);
    this.genderFemale = page.getByRole('radio').nth(1);
    this.dateOfBirthInput = page.locator('#dob');
    this.addressInput = page.locator('textarea[name="addr"]');
    this.cityInput = page.locator('input[name="city"]');
    this.stateInput = page.locator('input[name="state"]');
    this.pinInput = page.locator('input[name="pinno"]');
    this.mobileInput = page.locator('input[name="telephoneno"]');
    this.emailInput = page.locator('input[name="emailid"]');
    this.passwordInput = page.locator('input[name="password"]');
    this.submitButton = page.getByRole('button', { name: 'Submit' });
    this.resetButton = page.getByRole('button', { name: 'Reset' });
  }

  async open(): Promise<void> {
    await this.page.getByRole('link', { name: 'New Customer' }).click();
  }

  async fillForm(customer: CustomerDetails): Promise<void> {
    await this.customerNameInput.fill(customer.name);
    await (customer.gender === 'female' ? this.genderFemale : this.genderMale).check();
    await this.dateOfBirthInput.fill(customer.dateOfBirth);
    await this.addressInput.fill(customer.address);
    await this.cityInput.fill(customer.city);
    await this.stateInput.fill(customer.state);
    await this.pinInput.fill(customer.pin);
    await this.mobileInput.fill(customer.mobile);
    await this.emailInput.pressSequentially(customer.email);
    await this.passwordInput.fill(customer.password);
  }

  async submit(): Promise<void> {
    await this.submitButton.click();
  }

  detailCell(value: string): Locator {
    return this.page.getByRole('cell', { name: value, exact: true });
  }
}
