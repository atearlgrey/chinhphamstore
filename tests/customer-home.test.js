const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

const homePage = fs.readFileSync(
  path.join(__dirname, "../mockups/customer/home.html"),
  "utf8"
);

test("customer home starts with categories and omits the hero and trust blocks", () => {
  assert.match(
    homePage,
    /<main class="c-main">\s*<div class="section-title"><h2>Danh mục<\/h2><\/div>/
  );
  assert.doesNotMatch(homePage, /class="hero2"|class="trust"|class="trust-item"/);
  assert.doesNotMatch(
    homePage,
    /<strong>(?:Cân thật|Gọi xác nhận|Phí giao rõ ràng|Tích điểm)<\/strong>/
  );
});

test("customer home keeps category links, product sections, and the points signup CTA", () => {
  const categoryNav = homePage.match(
    /<nav class="cat-grid" aria-label="Danh mục sản phẩm">([\s\S]*?)<\/nav>/
  );

  assert.ok(categoryNav);
  assert.equal((categoryNav[1].match(/href="products\.html"/g) || []).length, 6);
  assert.ok(homePage.indexOf("Danh mục") < homePage.indexOf("Bán chạy"));
  assert.ok(homePage.indexOf("Danh mục") < homePage.indexOf("Set quà tặng"));
  assert.match(homePage, /<strong>Tích điểm mỗi đơn hàng<\/strong>/);
});
