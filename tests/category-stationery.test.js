const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

const readMockup = (file) =>
  fs.readFileSync(path.join(__dirname, "../mockups", file), "utf8");

test("customer and admin category controls replace produce and meat categories", () => {
  const customerProducts = readMockup("customer/products.html");
  const adminProducts = readMockup("admin/products.html");
  const adminForm = readMockup("admin/product-form.html");
  const customerDetail = readMockup("customer/product-detail.html");

  assert.match(customerProducts, /data-pick="cat"[^>]*>Văn phòng phẩm<\/button>/);
  assert.doesNotMatch(customerProducts, /data-pick="cat"[^>]*>(?:Rau củ|Thịt cá)<\/button>/);
  assert.match(adminProducts, /<option>Văn phòng phẩm<\/option>/);
  assert.doesNotMatch(adminProducts.match(/<select aria-label="Danh mục">([\s\S]*?)<\/select>/)[1], /Rau củ|Thịt cá/);
  assert.match(adminForm.match(/<select>([\s\S]*?)<\/select>/)[1], /<option>Văn phòng phẩm<\/option>/);
  assert.doesNotMatch(adminForm.match(/<select>([\s\S]*?)<\/select>/)[1], /Rau củ|Thịt cá/);
  assert.doesNotMatch(adminProducts, /<td>(?:Rau củ|Thịt cá)<\/td>/);
  assert.doesNotMatch(customerDetail, /cat:"(?:Rau củ|Thịt cá)"/);
});

test("customer and admin mockups include the seven stationery sample products", () => {
  const customerProducts = readMockup("customer/products.html");
  const adminProducts = readMockup("admin/products.html");
  const names = [
    "Vở học sinh 200 trang",
    "Bút bi mực xanh",
    "Bút chì HB",
    "Tẩy trắng",
    "Thước kẻ 20 cm",
    "Giấy A4 80 gsm",
    "Bìa hồ sơ tài liệu",
  ];

  for (const name of names) {
    assert.ok(customerProducts.includes(name), `customer listing includes ${name}`);
    assert.ok(adminProducts.includes(name), `admin listing includes ${name}`);
  }
  assert.equal((adminProducts.match(/<td>Văn phòng phẩm<\/td>/g) || []).length, 7);
});
