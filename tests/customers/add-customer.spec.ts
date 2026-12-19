import { test, expect } from '@playwright/test';
import { AddCustomerPage, type CustomerDetails } from '../pages/add-customer.page';
import { LoginPage } from '../pages/login.page';

test.describe('Add New Customer', () => {
  test('Create a customer with valid unique data', async ({ page }) => {
    const timestamp = Date.now().toString().slice(-9);
    const alphaSuffix = timestamp.replace(/\d/g, digit => String.fromCharCode(65 + Number(digit)));
    const customer: CustomerDetails = {
      name: `Auto Cust ${alphaSuffix}`,
      gender: 'female',
      dateOfBirth: '1990-01-01',
      address: '123 Test Street',
      city: 'Testville',
      state: 'TestState',
      pin: '123456',
      mobile: `9${timestamp}`,
      email: `g${timestamp}@gmail.com`,
      password: 'CustomerPass2026!',
    };
    const loginPage = new LoginPage(page);
    const addCustomerPage = new AddCustomerPage(page);

    // 1. Start from a fresh browser context, log in with the manager credentials from secure configuration, and open New Customer.
    await loginPage.goto();
    await loginPage.loginFromEnvironment();
    await expect(page).toHaveURL(/\/V4\/manager\/Managerhomepage\.php$/);
    await addCustomerPage.open();
    await expect(page).toHaveTitle('Guru99 Bank New Customer Entry Page');
    await expect(addCustomerPage.customerNameInput).toBeVisible();
    await expect(addCustomerPage.genderFemale).toBeVisible();
    await expect(addCustomerPage.dateOfBirthInput).toBeVisible();
    await expect(addCustomerPage.addressInput).toBeVisible();
    await expect(addCustomerPage.cityInput).toBeVisible();
    await expect(addCustomerPage.stateInput).toBeVisible();
    await expect(addCustomerPage.pinInput).toBeVisible();
    await expect(addCustomerPage.mobileInput).toBeVisible();
    await expect(addCustomerPage.emailInput).toBeVisible();
    await expect(addCustomerPage.passwordInput).toBeVisible();
    await expect(addCustomerPage.submitButton).toBeVisible();
    await expect(addCustomerPage.resetButton).toBeVisible();

    // 2. Enter synthetic valid values with a unique customer name, email, and mobile number; select a gender and provide valid date of birth, address, city, state, six-digit PIN, and customer password.
    await addCustomerPage.fillForm(customer);
    await expect(addCustomerPage.customerNameInput).toHaveValue(customer.name);
    await expect(addCustomerPage.genderFemale).toBeChecked();
    await expect(addCustomerPage.dateOfBirthInput).toHaveValue(customer.dateOfBirth);
    await expect(addCustomerPage.addressInput).toHaveValue(customer.address);
    await expect(addCustomerPage.cityInput).toHaveValue(customer.city);
    await expect(addCustomerPage.stateInput).toHaveValue(customer.state);
    await expect(addCustomerPage.pinInput).toHaveValue(customer.pin);
    await expect(addCustomerPage.mobileInput).toHaveValue(customer.mobile);
    await expect(addCustomerPage.emailInput).toHaveValue(customer.email);
    await expect(addCustomerPage.passwordInput).toHaveValue(customer.password);
    await expect(page.getByText('Email-ID is not valid')).toHaveCount(0);
    await expect(page.getByText('Date Field must not be blank')).toHaveCount(0);

    // 3. Select Submit and record the generated customer ID for this test run.
    await addCustomerPage.submit();
    await expect(page.getByText('Customer Registered Successfully!!!')).toBeVisible();
    const customerId = new URL(page.url()).searchParams.get('cid');
    if (!customerId) {
      throw new Error('The registration response did not contain a customer ID.');
    }
    test.info().annotations.push({ type: 'customer-id', description: customerId });
    await expect(addCustomerPage.detailCell(customerId)).toBeVisible();
    await expect(addCustomerPage.detailCell(customer.name)).toBeVisible();
    await expect(addCustomerPage.detailCell('female')).toBeVisible();
    await expect(addCustomerPage.detailCell(customer.dateOfBirth)).toBeVisible();
    await expect(addCustomerPage.detailCell(customer.address)).toBeVisible();
    await expect(addCustomerPage.detailCell(customer.city)).toBeVisible();
    await expect(addCustomerPage.detailCell(customer.state)).toBeVisible();
    await expect(addCustomerPage.detailCell(customer.pin)).toBeVisible();
    await expect(addCustomerPage.detailCell(customer.mobile)).toBeVisible();
    await expect(addCustomerPage.detailCell(customer.email)).toBeVisible();

    // 4. Log out or close the test context.
    await loginPage.logout();
    await expect(page).toHaveURL(/\/V4\/index\.php$/);
    await expect(loginPage.loginButton).toBeVisible();
  });
});
