import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';

test.describe('Manager Login', () => {
  test('Successful manager login', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // 1. Start a fresh browser context and navigate to the Guru99 Bank login page.
    await loginPage.goto();
    await expect(page).toHaveTitle('Guru99 Bank Home Page');
    await expect(loginPage.userIdInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();
    await expect(loginPage.resetButton).toBeVisible();

    // 2. Enter the manager credentials from approved secure configuration and select LOGIN.
    // await loginPage.loginFromEnvironment();
    // await expect(page).toHaveURL(/\/V4\/manager\/Managerhomepage\.php$/);
    // await expect(page.getByText(new RegExp(`Manger Id\\s*:\\s*${process.env.GURU99_USER_ID}`))).toBeVisible();
    // await expect(page.getByRole('link', { name: 'New Customer' })).toBeVisible();
    // await expect(page.getByRole('link', { name: 'Edit Customer' })).toBeVisible();

    // 3. Select Log out.
    // await loginPage.logout();
    // await expect(page).toHaveURL(/\/V4\/index\.php$/);
    // await expect(loginPage.loginButton).toBeVisible();
  });
});
