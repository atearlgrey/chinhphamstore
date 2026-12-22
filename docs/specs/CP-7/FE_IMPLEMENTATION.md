# FE Implementation — CP-7

## FE task mapping

| Task | Files | FR / AC |
| --- | --- | --- |
| FE-1: Replace the customer footer hotline placeholder with `19001001` and preserve surrounding footer content | `mockups/assets/shared.js`; regression coverage in `tests/footer-address.test.js` | FR-1, AC-1 |

The shared customer footer renderer keeps the existing “Hotline:” label and renders “Hotline: 19001001”. The regression test asserts that the number is present, the old placeholder is absent, and the store address and working hours remain present.

## Screen-to-API check

Customer home `mockups/customer/home.html` mounts `#c-footer` and loads `mockups/assets/shared.js`. Hotline is static content rendered by that shared script; no API request or backend change is needed.

## Commands and results

- `/opt/workhub/tools/toolchains/node-22-default-e2e657be612a/bin/node --test tests/*.test.js` — passed (7 tests, 0 failures), including AC-1.
- Production build / lint — not applicable and no configured command exists. The repository is a static HTML prototype and has no `package.json` or `angular.json`.
- FE-1 and its AC-1 regression test are present on the branch. The test verifies the hotline number, absence of the old placeholder, and preservation of address and working hours.

## API mismatches

None. CP-7 has no API contract or endpoint.

## Remaining risks

No product behavior risks identified. A production Angular build cannot be run because this repository contains only the static HTML prototype and has no Angular build configuration.
