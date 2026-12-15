const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

const readCustomer = (file) =>
  fs.readFileSync(path.join(__dirname, "../mockups/customer", file), "utf8");

test("customer category navigation and product samples omit gift sets", () => {
  const products = readCustomer("products.html");
  const detail = readCustomer("product-detail.html");
  const shared = fs.readFileSync(
    path.join(__dirname, "../mockups/assets/shared.js"),
    "utf8"
  );

  assert.doesNotMatch(products, /data-pick="cat"[^>]*>Set quà<\/button>/);
  assert.doesNotMatch(products, /set-tet-1\.jpg|Hộp quà Tết 2027/);
  assert.doesNotMatch(shared, /<a href="products\.html">Set quà<\/a>/);
  assert.doesNotMatch(detail, /Set quà|Set làm bánh|Hộp quà Tết|Pepero|set-tet-|set-banh-que-/);
  assert.doesNotMatch(detail, /data-kind="(?:set|kit)"|data-kind-box="(?:set|kit)"|data-ver|KIT|renderKit|showKit/);
  assert.match(detail, /data-kind="variant"/);
  assert.match(detail, /data-kind-box="variant"/);
});

test("customer pages omit loyalty content while preserving checkout and account navigation", () => {
  const customerDir = path.join(__dirname, "../mockups/customer");
  const pages = fs.readdirSync(customerDir).filter((file) => file.endsWith(".html"));

  for (const page of pages) {
    assert.doesNotMatch(
      readCustomer(page),
      /điểm|tích điểm/i,
      `${page} omits points`
    );
  }

  const checkout = readCustomer("checkout.html");
  const account = readCustomer("account.html");
  assert.match(checkout, /id="h1">Thông tin nhận hàng/);
  assert.match(checkout, /id="h2">Phương thức thanh toán/);
  assert.match(checkout, /id="consent"/);
  assert.doesNotMatch(checkout, /pointBox|#h3|id="h3"/);
  assert.match(checkout, /loginHint\.hidden = true/);
  assert.match(account, /href="#orders">Đơn hàng/);
  assert.match(account, /href="#addr">Địa chỉ/);
  assert.match(account, /href="#profile">Thông tin/);
  assert.doesNotMatch(account, /href="#points"|id="points"/);
});
