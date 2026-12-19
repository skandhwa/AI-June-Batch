import type { Locator, Page } from '@playwright/test';

export class LoginPage {
  readonly userIdInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly resetButton: Locator;

  constructor(private readonly page: Page) {
    this.userIdInput = page.locator('input[name="uid"]');
    this.passwordInput = page.locator('input[name="password"]');
    this.loginButton = page.getByRole('button', { name: 'LOGIN' });
    this.resetButton = page.getByRole('button', { name: 'RESET' });
  }

  async goto(): Promise<void> {
    await this.page.goto('https://demo.guru99.com/V4/index.php');
  }

  async login(userId: string, password: string): Promise<void> {
    await this.userIdInput.fill(userId);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async loginFromEnvironment(): Promise<void> {
    const userId = process.env.GURU99_USER_ID;
    const password = process.env.GURU99_PASSWORD;
    if (!userId || !password) {
      throw new Error('Set GURU99_USER_ID and GURU99_PASSWORD before running this test.');
    }

    await this.login(userId, password);
  }

  async logout(): Promise<void> {
    this.page.once('dialog', dialog => dialog.accept());
    await this.page.getByRole('link', { name: 'Log out' }).click();
  }
}
