// import { test, expect } from '@playwright/test';
// import { AddCustomerPage, type CustomerDetails } from '../pages/add-customer.page';
// import { EditCustomerPage } from '../pages/edit-customer.page';
// import { LoginPage } from '../pages/login.page';

// test.describe('Edit Customer', () => {
//   test('Find and update an existing customer', async ({ page }) => {
//     const timestamp = Date.now().toString().slice(-9);
//     const alphaSuffix = timestamp.replace(/\d/g, digit => String.fromCharCode(65 + Number(digit)));
//     const customer: CustomerDetails = {
//       name: `Edit Cust ${alphaSuffix}`,
//       gender: 'male',
//       dateOfBirth: '1991-02-03',
//       address: '456 Before Update Road',
//       city: 'Editville',
//       state: 'EditState',
//       pin: '654321',
//       mobile: `8${timestamp}`,
//       email: `e${timestamp}@gmail.com`,
//       password: 'EditPass2026!',
//     };
//     const updatedAddress = `Updated Test Avenue ${timestamp}`;
//     const loginPage = new LoginPage(page);
//     const addCustomerPage = new AddCustomerPage(page);
//     const editCustomerPage = new EditCustomerPage(page);

//     // 1. Start from a fresh manager session. Create a unique synthetic customer as test setup, or provision a unique customer fixture, and retain its customer ID.
//     await loginPage.goto();
//     await loginPage.loginFromEnvironment();
//     await expect(page).toHaveURL(/\/V4\/manager\/Managerhomepage\.php$/);
//     await addCustomerPage.open();
//     await addCustomerPage.fillForm(customer);
//     await expect(addCustomerPage.customerNameInput).toHaveValue(customer.name);
//     await expect(addCustomerPage.emailInput).toHaveValue(customer.email);
//     await expect(addCustomerPage.mobileInput).toHaveValue(customer.mobile);
//     await expect(page.getByText('Email-ID is not valid')).toHaveCount(0);
//     await addCustomerPage.submit();
//     await expect(page.getByText('Customer Registered Successfully!!!')).toBeVisible();
//     const customerId = new URL(page.url()).searchParams.get('cid');
//     if (!customerId) {
//       throw new Error('The setup customer registration response did not contain a customer ID.');
//     }
//     test.info().annotations.push({ type: 'customer-id', description: customerId });
//     await expect(addCustomerPage.detailCell(customerId)).toBeVisible();
//     await expect(addCustomerPage.detailCell(customer.name)).toBeVisible();

//     // 2. Open Edit Customer, enter the setup customer's ID, and select Submit.
//     await editCustomerPage.open();
//     await expect(page).toHaveTitle('Guru99 Bank Edit Customer Page');
//     await expect(editCustomerPage.customerIdInput).toBeVisible();
//     await expect(editCustomerPage.submitButton).toBeVisible();
//     await editCustomerPage.findCustomer(customerId);
//     await expect(page).toHaveTitle('Guru99 Bank Edit Customer Entry Page');
//     await expect(editCustomerPage.customerNameInput).toHaveValue(customer.name);
//     await expect(editCustomerPage.customerNameInput).toBeDisabled();
//     await expect(editCustomerPage.genderInput).toHaveValue('male');
//     await expect(editCustomerPage.genderInput).toBeDisabled();
//     await expect(editCustomerPage.dateOfBirthInput).toHaveValue(customer.dateOfBirth);
//     await expect(editCustomerPage.dateOfBirthInput).toBeDisabled();
//     await expect(editCustomerPage.addressInput).toHaveValue(customer.address);
//     await expect(editCustomerPage.addressInput).toBeEnabled();
//     await expect(editCustomerPage.cityInput).toHaveValue(customer.city);
//     await expect(editCustomerPage.stateInput).toHaveValue(customer.state);
//     await expect(editCustomerPage.pinInput).toHaveValue(customer.pin);
//     await expect(editCustomerPage.mobileInput).toHaveValue(customer.mobile);
//     await expect(editCustomerPage.emailInput).toHaveValue(customer.email);

//     // 3. Change one or more non-sensitive fields, such as address or city, to unique synthetic values and submit the update.
//     await editCustomerPage.updateAddress(updatedAddress);
//     await expect(editCustomerPage.addressInput).toHaveValue(updatedAddress);
//     const updateResponse = await editCustomerPage.submitUpdate();
//     await editCustomerPage.openLookup();
//     await editCustomerPage.findCustomer(customerId);
//     await expect(editCustomerPage.addressInput).toHaveValue(updatedAddress);

//     // 4. Log out or close the test context.
//     await loginPage.logout();
//     await expect(page).toHaveURL(/\/V4\/index\.php$/);
//     await expect(loginPage.loginButton).toBeVisible();
//     await expect(updateResponse.status()).toBe(200);
//   });
// });
