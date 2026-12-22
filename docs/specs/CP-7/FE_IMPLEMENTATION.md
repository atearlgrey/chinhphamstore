# FE Implementation — CP-7

## FE task mapping

| Task | Files | FR / AC |
| --- | --- | --- |
| FE-1: Replace the customer footer hotline placeholder with `19001001` and preserve surrounding footer content | `mockups/assets/shared.js`; regression coverage in `tests/footer-address.test.js` | FR-1, AC-1 |

The shared customer footer renderer keeps the existing “Hotline:” label and renders “Hotline: 19001001”. The regression test asserts that the number is present, the old placeholder is absent, and the store address and working hours remain present.

## Screen-to-API check

Customer home `mockups/customer/home.html` mounts `#c-footer` and loads `mockups/assets/shared.js`. Hotline is static content rendered by that shared script; no API request or backend change is needed.

## Commands and results

- `node --test tests/*.test.js` — unable to run: `node` is not installed in this environment.
- Production build — not available: this is a static HTML prototype with no `package.json`, `angular.json`, or Angular build configuration.
- Git working tree was clean at review time. Current commit `514c591` contains the FE-1 change and test update.

## API mismatches

None. CP-7 has no API contract or endpoint.

## Remaining risks

Automated tests and a production build could not be executed because the environment has no Node.js runtime and the repository has no Angular build setup. The repository uses Node's built-in `node:test` test files, so the footer test should be run where Node.js is available.
