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

test("customer home keeps category links and the points signup CTA while omitting product sections", () => {
  const categoryNav = homePage.match(
    /<nav class="cat-grid" aria-label="Danh mục sản phẩm">([\s\S]*?)<\/nav>/
  );

  assert.ok(categoryNav);
  assert.equal((categoryNav[1].match(/href="products\.html"/g) || []).length, 5);
  assert.match(categoryNav[1], />Set quà<\/a>/);
  assert.match(categoryNav[1], />Văn phòng phẩm<\/a>/);
  assert.doesNotMatch(categoryNav[1], /Rau củ|Thịt cá/);
  assert.doesNotMatch(homePage, /Bán chạy|Set quà tặng/);
  assert.doesNotMatch(homePage, /ca-chua-bi-1\.jpg|ao-thun-tron-1\.jpg|lavie-500-1\.jpg|giay-gat-1\.jpg|gao-st25-1\.jpg|set-tet-1\.jpg|set-banh-que-1\.jpg/);
  assert.match(homePage, /<strong>Tích điểm mỗi đơn hàng<\/strong>/);
});
