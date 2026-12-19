# Guru99 Bank browser tests

The manager login scenarios read credentials from `GURU99_USER_ID` and `GURU99_PASSWORD`. Set both variables in the local shell or CI secret store; do not commit credentials.

In PowerShell, set the variables and run the selected scenarios serially:

```powershell
$env:GURU99_USER_ID = '<manager user ID>'
$env:GURU99_PASSWORD = '<manager password>'
npx playwright test tests/login/manager-login.spec.ts tests/customers/add-customer.spec.ts tests/customers/edit-customer.spec.ts --project=chromium --workers=1
```

The add and edit scenarios create persistent synthetic customer records on the shared Guru99 demo site. The edit scenario creates and edits its own customer so it does not depend on another test's data.