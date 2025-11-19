# Test Case 01: Validate Empty Login Fields

| Field | Value |
| :--- | :--- |
| **Test Case ID** | TC-LOGIN-001 |
| **Test Type** | Functional / Negative |
| **Priority** | High |
| **Tested Module** | Login Page (index.html) |
| **Test Status** | Passed |
| **Tested By** | Andrés Bermeo |

---

## Objective

Ensure the login page displays an error message when the Email and Password fields are left empty upon clicking the 'Log In' button.

---

## Steps to Reproduce

| Step | Action |
| :--- | :--- |
| 1 | Open the login page (index.html). |
| 2 | Ensure the Email field is empty. |
| 3 | Ensure the Password field is empty. |
| 4 | Click on the **"Log In"** button. |

---

## Expected Result

The validation message **"Please fill in all fields."** is displayed immediately below the login form.

---

## Actual Result

The validation message **"Please fill in all fields."** was successfully displayed below the login form, confirming that the system correctly prevents submission when both mandatory fields are empty.

---

## Comments

The system successfully prevented login when mandatory fields were empty, showing the correct user-friendly error message as implemented in the validation logic.