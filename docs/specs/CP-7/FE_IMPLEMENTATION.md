# FE Implementation — CP-7

## FE task mapping

| Task | Files | FR / AC |
| --- | --- | --- |
| FE-1: Replace the customer footer hotline placeholder with `19001001` and preserve surrounding footer content | `mockups/assets/shared.js`; regression coverage in `tests/footer-address.test.js` | FR-1, AC-1 |

The shared customer footer renderer keeps the existing “Hotline:” label and renders “Hotline: 19001001”. The regression test asserts that the number is present, the old placeholder is absent, and the store address and working hours remain present.

## Screen-to-API check

Customer home `mockups/customer/home.html` mounts `#c-footer` and loads `mockups/assets/shared.js`. Hotline is static content rendered by that shared script; no API request or backend change is needed.

## Commands and results

- `node --test tests/*.test.js` — blocked; the command exits 127 because Node.js is not installed (`node: command not found`).
- Production build / lint — not available. This repository is a static HTML prototype and has no `package.json`, `angular.json`, or configured build/lint command.
- FE-1 and its regression test are present on the branch. This implementation step verified the existing files and updated this report; no further product code changes were needed.

## API mismatches

None. CP-7 has no API contract or endpoint.

## Remaining risks

The footer assertion and full Node test suite could not be executed in this environment because Node.js is unavailable. A production Angular build does not apply to this static prototype. The source and test changes are in place, but platform checks that require a passing test run may remain unmet until Node.js is available.
