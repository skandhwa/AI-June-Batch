# Guru99 Bank Login and Customer Management Test Plan

## Application Overview

Plan browser-based functional and negative testing for Guru99 Bank at https://demo.guru99.com/V4/index.php. Scope includes manager login, adding a new customer, and editing an existing customer. The site was inspected in a Chromium session using the requester-provided demo manager account; the manager home page exposes New Customer and Edit Customer navigation. The New Customer form includes customer name, gender, date of birth, address, city, state, PIN, mobile number, email, password, Submit, and Reset. Edit Customer begins with a customer ID lookup. Use synthetic customer data and provide credentials through secure local test configuration; do not put passwords or tokens in test code, reports, or source control. The demo site is shared/external and test runs that submit customer records can create persistent demo data.

## Test Scenarios

### 1. Manager Login

**Seed:** `tests/seed.spec.ts`

#### 1.1. Successful manager login

**File:** `tests/login/manager-login.spec.ts`

**Steps:**
  1. Start a fresh browser context and navigate to https://demo.guru99.com/V4/index.php.
    - expect: The Guru99 Bank login page is displayed with UserID, Password, LOGIN, and RESET controls.
  2. Enter the manager credentials from the approved secure test configuration and select LOGIN.
    - expect: The manager home page loads.
    - expect: The page identifies the authenticated manager and displays the New Customer and Edit Customer navigation links.
  3. Select Log out.
    - expect: The login page is displayed and the manager session is ended.

#### 1.2. Reject invalid manager password

**File:** `tests/login/manager-login.spec.ts`

**Steps:**
  1. Start a fresh browser context and open the login page.
    - expect: The UserID and Password fields are available.
  2. Enter the configured manager ID and an intentionally incorrect password, then select LOGIN.
    - expect: Authentication is rejected with a visible error or alert.
    - expect: The manager home page is not displayed and no authenticated manager navigation is available.

#### 1.3. Handle empty manager credentials

**File:** `tests/login/manager-login.spec.ts`

**Steps:**
  1. Start a fresh browser context, open the login page, leave both credential fields empty, and select LOGIN.
    - expect: The page prevents successful authentication and remains on the login page.
    - expect: A validation message or browser-native required-field feedback is shown, if enforced by the application.

### 2. Add New Customer

**Seed:** `tests/seed.spec.ts`

#### 2.1. Create a customer with valid unique data

**File:** `tests/customers/add-customer.spec.ts`

**Steps:**
  1. Start from a fresh browser context, log in with the manager credentials from secure configuration, and open New Customer.
    - expect: The Add New Customer form is displayed with all customer fields and Submit and Reset controls.
  2. Enter synthetic valid values with a unique customer name, email, and mobile number; select a gender and provide valid date of birth, address, city, state, six-digit PIN, and customer password.
    - expect: Entered values are accepted by their corresponding fields without validation errors.
  3. Select Submit and record the generated customer ID for this test run.
    - expect: The application confirms successful customer registration and displays a customer ID.
    - expect: The displayed customer details match the submitted values.
  4. Log out or close the test context.
    - expect: The test ends without reusing the authenticated session in another scenario.

#### 2.2. Reject incomplete customer details

**File:** `tests/customers/add-customer.spec.ts`

**Steps:**
  1. Start from a fresh manager session and open New Customer.
    - expect: The blank customer entry form is displayed.
  2. Leave required customer fields blank, enter no customer data, and select Submit.
    - expect: The application prevents creation of an incomplete customer and provides validation feedback.
    - expect: No customer ID or success confirmation is shown.

#### 2.3. Validate malformed customer fields

**File:** `tests/customers/add-customer.spec.ts`

**Steps:**
  1. Start from a fresh manager session and open New Customer.
    - expect: The customer entry form is displayed.
  2. Enter otherwise valid synthetic customer data, but use malformed values in turn for email, PIN, mobile number, and fields that accept letters only; submit each invalid variant independently.
    - expect: Each invalid value is rejected with field or form validation feedback.
    - expect: The customer is not created until all invalid values are corrected.

#### 2.4. Reset the new-customer form

**File:** `tests/customers/add-customer.spec.ts`

**Steps:**
  1. Start from a fresh manager session, open New Customer, and enter sample values in multiple fields.
    - expect: The entered sample values appear in the intended fields.
  2. Select Reset.
    - expect: Entered values are cleared or returned to their initial defaults, including the default gender selection.
    - expect: No customer record is created.

### 3. Edit Customer

**Seed:** `tests/seed.spec.ts`

#### 3.1. Find and update an existing customer

**File:** `tests/customers/edit-customer.spec.ts`

**Steps:**
  1. Start from a fresh manager session. Create a unique synthetic customer as test setup, or provision a unique customer fixture, and retain its customer ID.
    - expect: A customer ID is available that belongs to this test and can be safely modified.
  2. Open Edit Customer, enter the setup customer's ID, and select Submit.
    - expect: The customer edit form loads for the requested ID.
    - expect: Existing customer details are populated and editable as supported by the application.
  3. Change one or more non-sensitive fields, such as address or city, to unique synthetic values and submit the update.
    - expect: The application confirms the update.
    - expect: The saved customer details reflect the changed values when the record is reopened or otherwise verified.
  4. Log out or close the test context.
    - expect: The edit scenario ends without sharing session state with other tests.

#### 3.2. Reject a customer ID containing invalid characters

**File:** `tests/customers/edit-customer.spec.ts`

**Steps:**
  1. Start from a fresh manager session and open Edit Customer.
    - expect: The customer ID lookup form is displayed.
  2. Enter a customer ID containing alphabetic or punctuation characters and select Submit.
    - expect: The application rejects the ID and displays validation feedback; the observed demo response for non-numeric characters is “Special characters are not allowed”.
    - expect: The edit-details form does not load.

#### 3.3. Handle a well-formed but unknown customer ID

**File:** `tests/customers/edit-customer.spec.ts`

**Steps:**
  1. Start from a fresh manager session and open Edit Customer.
    - expect: The customer ID lookup form is displayed.
  2. Enter a numeric ID confirmed not to exist in the test dataset and select Submit.
    - expect: The application reports that the customer cannot be found or otherwise prevents editing.
    - expect: No unrelated customer's details are displayed or changed.

#### 3.4. Reset the customer ID lookup

**File:** `tests/customers/edit-customer.spec.ts`

**Steps:**
  1. Start from a fresh manager session, open Edit Customer, and enter a syntactically valid customer ID.
    - expect: The entered ID appears in the lookup field.
  2. Select Reset.
    - expect: The customer ID field is cleared and the edit-details form is not opened.
