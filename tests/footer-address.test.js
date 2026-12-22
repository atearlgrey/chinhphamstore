const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const sharedScript = fs.readFileSync(
  path.join(__dirname, "../mockups/assets/shared.js"),
  "utf8"
);

test("AC-1 customer footer renders hotline, store address and working hours", () => {
  const footer = {};
  const document = {
    body: {
      getAttribute: () => "",
      hasAttribute: () => false,
      insertAdjacentHTML: () => {},
    },
    documentElement: { setAttribute: () => {} },
    getElementById: (id) => (id === "c-footer" ? footer : null),
    querySelector: () => null,
    querySelectorAll: () => [],
    addEventListener: () => {},
  };

  vm.runInNewContext(sharedScript, { document, window: {} });

  assert.match(footer.outerHTML, /Địa chỉ cửa hàng: Cổng làng Phú Đô/);
  assert.match(footer.outerHTML, /Hotline: 19001001/);
  assert.doesNotMatch(footer.outerHTML, /Hotline: \(điền sau\)/);
  assert.match(footer.outerHTML, /Giờ làm việc: 08:00 - 23:00/);
  assert.doesNotMatch(footer.outerHTML, /Giờ làm việc: \(điền sau\)/);
});
