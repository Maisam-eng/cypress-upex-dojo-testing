
## 3. Registration

| ID          | Test Scenario                              | Expected Result                                                     | Priority |
| ----------- | ------------------------------------------ | ------------------------------------------------------------------- | -------- |
| REGISTER-01 | Register successfully with valid information | User account is created successfully                               | High     |
| REGISTER-02 | Submit registration form with empty fields | Required field validation messages are displayed                   | High     |
| REGISTER-03 | Register with an invalid email format      | Email validation message is displayed                               | High     |
| REGISTER-04 | Register with a password shorter than 6 characters | Password validation message is displayed                    | High     |
| REGISTER-05 | Register with mismatched passwords         | Password mismatch validation message is displayed                  | High     |
| REGISTER-06 | Register using an already registered email | Registration is rejected and an appropriate error message is displayed | High |
| REGISTER-07 | Verify navigation to Login page            | User is redirected to Login page                                    | Medium   |
| REGISTER-08 | Verify navigation to Registration page from Navbar | User is redirected to Registration page                     | Medium   |
