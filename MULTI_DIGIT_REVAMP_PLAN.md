# Multi-Digit Deciphering - Revised Plan

## 1. Introduction

This document presents a revised plan for the multi-digit deciphering feature, based on new, more specific user requirements. The feature is now defined by strict validation rules and clear modes of operation, focusing on finding missing digits in either the base of the number or the check digits, but not both simultaneously.

## 2. Revised Feature Specification

The deciphering functionality will be governed by the following modes, determined by the user's input. Any input not matching these patterns will result in an error.

### Mode 1: Find Missing Base Digits

This mode is for discovering missing digits in the main body of the number.

-   **Trigger:** The user provides an input where:
    1.  The two final check digits are fully present.
    2.  There are 1 to 3 missing digits (placeholders) **only in the base number** (the first 9 digits for CPF, first 12 for CNPJ).
-   **Functionality:** The application will iterate through all possible digit combinations for the placeholders and return all valid base numbers that result in the provided check digits.
-   **Limit:** This feature will be limited to a maximum of **3 missing digits**.
-   **Example (CPF):** Input `111 44_ _77-35`. The app would find the two missing digits in the base that validate against the check digits `35`.

### Mode 2: Find Missing Check Digits

This mode is for calculating the check digits when the base is known.

-   **Trigger:** The user provides an input where:
    1.  The base number is complete and has no missing digits.
    2.  Either one or both of the final check digits are missing.
-   **Functionality:** The application will calculate the one or two missing check digits.
-   **Status:** This functionality is already implemented and tested.

### Global Input Validation

A strict validation layer will be added to the `decipher` function.

-   If the input has missing digits (placeholders) in **both** the base number and the check digits, the operation will be prevented, and an error message will be shown.
-   If the input has more than 3 missing digits in the base, the operation will be prevented.
-   If the input length is invalid and does not correspond to any of the defined modes, an error will be shown.

---

## 3. Revised Implementation Plan

### Step 1: Update Composables (`useCpf.js`, `useCnpj.js`)

A new function, `findMissingBaseDigits`, will be created to handle "Mode 1".

**Function:** `findMissingBaseDigits(documentWithPlaceholders)`
-   **Input:** A string with 1-3 placeholders in the base and complete check digits (e.g., `111 44_ 77_-35`).
-   **Logic:**
    1.  Separate the base with placeholders from the provided check digits.
    2.  Identify the indices of the placeholders in the base.
    3.  Recursively iterate through digit combinations (0-9) for the placeholder positions.
    4.  For each full base candidate generated, run the *existing* `calculateCpfVerifyingDigits` (or CNPJ equivalent) function.
    5.  Compare the result of the calculation with the user-provided check digits.
    6.  If they match, the base candidate is a valid solution.
-   **Output:** An array of valid, complete CPF/CNPJ numbers.

### Step 2: Refactor `Decipher.vue`

The `decipher` method will be refactored to act as a dispatcher based on the new, strict rules.

1.  **Props:** A new `findMissingBaseDigitsFn` prop will be added.
2.  **`decipher()` Refactor:**
    -   The method will first inspect the input string (`document.value`) to count the number and location of placeholders.
    -   **If** placeholders are only in the check digits (Mode 2), call the existing `calculateFn`.
    -   **Else if** placeholders (1-3) are only in the base (Mode 1), call the new `findMissingBaseDigitsFn`.
    -   **Else**, show the appropriate validation error (e.g., "Invalid input: cannot have missing digits in both the base and check digits.").
3.  **UI for Multiple Results:** The UI changes proposed in the previous plan (displaying a list of results, copy button per item) are still relevant for "Mode 1" and will be implemented.

### Step 3: Update Test Suites

-   The existing test suite (`Decipher.state.spec.js`) will be updated to reflect these new, stricter requirements.
-   Tests will be added for the "Find Missing Base Digits" mode.
-   Tests will be added to ensure the global input validation works correctly (e.g., it rejects inputs with missing digits in both parts).

## 4. Next Steps

1.  Await user approval of this revised plan.
2.  Implement the `findMissingBaseDigits` function in the composables.
3.  Update the parent components to pass the new function.
4.  Refactor `Decipher.vue` to implement the strict validation and dispatching logic.
5.  Update the test suites to match the new specification.
