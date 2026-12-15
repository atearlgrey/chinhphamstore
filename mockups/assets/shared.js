/* Khung dùng chung cho bản vẽ HTML tĩnh: icon, header/footer khách hàng, sidebar quản trị.
   Chạy được khi mở thẳng file (không cần server). Không phải mã của bản Angular. */
(function () {
  var STORE = "Chính Phạm Store";
  var PATHS = {
    home: '<path d="M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    cart: '<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.7 12.3a1 1 0 001 .7h9.1a1 1 0 001-.8L21 7H6"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
    box: '<path d="M3 7.5L12 3l9 4.5v9L12 21l-9-4.5z"/><path d="M3 7.5L12 12l9-4.5M12 12v9"/>',
    truck: '<rect x="2" y="6" width="12" height="10" rx="1"/><path d="M14 9h4l3 3v4h-7"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-3.5 3-6 7-6s7 2.5 7 6"/><path d="M16 4.5a3.5 3.5 0 010 7M18 14c2.5.6 4 2.6 4 6"/>',
    tag: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.2"/>',
    store: '<path d="M4 9l1.5-5h13L20 9M4 9v11h16V9M4 9c0 2 3 2 4 0 1 2 3 2 4 0 1 2 3 2 4 0 1 2 4 2 4 0M10 20v-6h4v6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    out: '<path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/>',
    gift: '<rect x="3" y="8" width="18" height="4"/><path d="M5 12v9h14v-9M12 8v13M12 8c-3 0-4.5-1-4.5-2.5S9 3 10.5 4 12 8 12 8zm0 0c3 0 4.5-1 4.5-2.5S15 3 13.5 4 12 8 12 8z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    map: '<path d="M12 21s7-6 7-11a7 7 0 10-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    star: '<path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>',
    shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>',
    phone: '<path d="M5 3h4l2 5-2.5 1.5a11 11 0 006 6L16 13l5 2v4a2 2 0 01-2 2A16 16 0 013 5a2 2 0 012-2z"/>',
    scale: '<path d="M12 3v18M5 21h14M5 7h14M5 7l-3 7a3 3 0 006 0zM19 7l-3 7a3 3 0 006 0z"/>',
    cog: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
    leaf: '<path d="M5 19c0-9 5-14 15-14 0 10-5 15-14 15"/><path d="M5 19l8-8"/>',
    meat: '<path d="M15 3a6 6 0 013 11l-3 3-8-8zM8 9l-4 4a2 2 0 003 3l1-1"/><path d="M6 19l-2 2"/>',
    jar: '<path d="M7 3h10v3H7zM6 6h12v15H6z"/><path d="M6 11h12M6 16h12"/>',
    shirt: '<path d="M8 3L3 6l2 4 3-1v12h8V9l3 1 2-4-5-3a4 4 0 01-8 0z"/>',
    shoe: '<path d="M3 17v-5l5-1 3 3h4l6 2v4H3z"/><path d="M8 11l1 2"/>',
    filter: '<path d="M3 5h18l-7 8v6l-4 2v-8z"/>',
    trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    heart: '<path d="M12 20s-8-5-8-11a4.5 4.5 0 018-2.7A4.5 4.5 0 0120 9c0 6-8 11-8 11z"/>',
    chevron: '<path d="M9 6l6 6-6 6"/>'
  };
  function ic(n, extra) {
    return '<svg class="ic ' + (extra || '') + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + (PATHS[n] || '') + '</svg>';
  }
  window.ic = ic;
  function fillIcons() {
    document.querySelectorAll("i[data-ic]").forEach(function (el) {
      el.outerHTML = ic(el.getAttribute("data-ic"));
    });
  }

  var body = document.body;
  var active = body.getAttribute("data-active") || "";
  function on(k) { return active === k ? "on" : ""; }
  function cur(k) { return active === k ? ' aria-current="page"' : ""; }

  /* Skip link + id cho vùng nội dung chính */
  var mainEl = document.querySelector(".c-main, .a-main");
  if (mainEl && !mainEl.id) mainEl.id = "main";
  var isCustomer = !!document.getElementById("c-header");
  var pre = (isCustomer ? '<div class="demo-bar">Bản vẽ giao diện - dữ liệu mẫu</div>' : "") +
    (mainEl ? '<a class="skip" href="#main">Bỏ qua, đến nội dung chính</a>' : "");
  if (pre) body.insertAdjacentHTML("afterbegin", pre);

  /* ---------- Khách hàng ---------- */
  var ch = document.getElementById("c-header");
  if (ch) {
    ch.outerHTML =
      '<header class="c-header"><div class="bar">' +
      '<a class="c-logo" href="home.html" aria-label="' + STORE + ', về trang chủ"><span class="mark" aria-hidden="true">CP</span><span>' + STORE + '</span></a>' +
      '<div class="c-actions">' +
      '<a class="icon-btn hide-m" href="track-order.html">' + ic("truck") + '<span class="label">Tra cứu đơn</span></a>' +
      '<a class="icon-btn" href="cart.html" aria-label="Giỏ hàng, 3 sản phẩm">' + ic("cart") + '<span class="label">Giỏ hàng</span><span class="count" aria-hidden="true">3</span></a>' +
      '<a class="icon-btn hide-m" href="login.html">' + ic("user") + '<span class="label">Đăng nhập</span></a>' +
      '</div>' +
      '<form class="c-search" role="search" onsubmit="location.href=\'products.html\';return false">' + ic("search") +
      '<label class="sr-only" for="q">Tìm sản phẩm</label><input id="q" type="search" placeholder="Tìm vở, bút, áo, giày..." autocomplete="off"></form>' +
      '</div></header>' +
      '<nav class="c-nav-desktop" aria-label="Danh mục"><div class="in">' +
      '<a href="products.html">Tất cả sản phẩm</a><a href="products.html">Văn phòng phẩm</a><a href="products.html">Quần áo</a>' +
      '<a href="products.html">Giày dép</a><a href="products.html">Set quà</a></div></nav>';
  }
  var cf = document.getElementById("c-footer");
  if (cf) {
    cf.outerHTML =
      '<footer class="c-footer"><div class="in">' +
      '<div><strong>' + STORE + '</strong><ul><li>Địa chỉ cửa hàng: Cổng làng Phú Đô</li><li>Hotline: (điền sau)</li><li>Giờ làm việc: 08:00 - 23:00</li></ul></div>' +
      '<div><strong>Hỗ trợ</strong><ul><li><a href="track-order.html">Tra cứu đơn hàng</a></li><li><a href="privacy.html">Chính sách bảo mật</a></li></ul></div>' +
      '<div><strong>Tài khoản</strong><ul><li><a href="login.html">Đăng nhập</a></li><li><a href="register.html">Đăng ký</a></li></ul></div>' +
      '</div></footer>' +
      '<nav class="bottom-nav" aria-label="Điều hướng chính">' +
      '<a class="' + on("home") + '" href="home.html"' + cur("home") + '>' + ic("home") + 'Trang chủ</a>' +
      '<a class="' + on("products") + '" href="products.html"' + cur("products") + '>' + ic("grid") + 'Sản phẩm</a>' +
      '<a class="' + on("cart") + '" href="cart.html"' + cur("cart") + '>' + ic("cart") + 'Giỏ hàng<span class="count" aria-hidden="true">3</span><span class="sr-only">, 3 sản phẩm</span></a>' +
      '<a class="' + on("account") + '" href="account.html"' + cur("account") + '>' + ic("user") + 'Tài khoản</a>' +
      '</nav>';
  }

  /* ---------- Quản trị ---------- */
  var side = document.getElementById("a-side");
  if (side) {
    var role = localStorage.getItem("cp_role") || "admin";
    var items = [
      ["grp", "Bán hàng"],
      ["dashboard", "dashboard.html", "home", "Tổng quan"],
      ["orders", "orders.html", "list", "Đơn hàng"],
      ["customers", "customers.html", "users", "Khách hàng và điểm"],
      ["grp", "Hàng hóa"],
      ["products", "products.html", "box", "Sản phẩm"],
      ["sets", "sets.html", "gift", "Set hàng"],
      ["inventory", "inventory.html", "grid", "Tồn kho và hạn dùng"],
      ["receive", "receive-stock.html", "plus", "Nhập kho (lô hàng)"],
      ["suppliers", "suppliers.html", "store", "Nhà cung cấp"],
      ["grp", "Hệ thống"],
      ["shipping", "shipping-zones.html", "truck", "Phí giao hàng", "admin"],
      ["reports", "reports.html", "chart", "Doanh thu và lợi nhuận", "admin"],
      ["staff", "staff.html", "user", "Nhân viên", "admin"]
    ];
    var nav = items.map(function (i) {
      if (i[0] === "grp") return '<div class="grp">' + i[1] + '</div>';
      var cls = (active === i[0] ? "on" : "") + (i[4] === "admin" ? " admin-only" : "");
      return '<a class="' + cls + '" href="' + i[1] + '"' + cur(i[0]) + '>' + ic(i[2]) + i[3] + '</a>';
    }).join("");
    side.outerHTML = '<aside class="a-side"><div class="brand"><span class="mark" aria-hidden="true">CP</span>' + STORE + '</div><nav aria-label="Menu quản trị">' + nav + '</nav></aside>';
    var top = document.getElementById("a-top");
    if (top) {
      top.outerHTML = '<div class="a-top"><span class="muted small">Trang quản trị</span>' +
        '<div class="role-sw"><label for="roleSel" style="margin:0;font-weight:400">Vai trò:</label><select id="roleSel"><option value="admin">Quản trị viên</option><option value="staff">Nhân viên bán hàng</option></select>' +
        '<a class="btn ghost sm" href="login.html">' + ic("out") + 'Thoát</a></div></div>';
      var sel = document.getElementById("roleSel");
      sel.value = role;
      sel.addEventListener("change", function () { localStorage.setItem("cp_role", sel.value); applyRole(); });
    }
    applyRole();
  }
  function applyRole() {
    var role = localStorage.getItem("cp_role") || "admin";
    document.documentElement.setAttribute("data-role", role);
    var hide = role !== "admin";
    document.querySelectorAll(".admin-only").forEach(function (el) { el.classList.toggle("hidden", hide); });
    document.querySelectorAll(".staff-note").forEach(function (el) { el.classList.toggle("hidden", !hide); });
    if (hide && body.hasAttribute("data-admin-page")) {
      var m = document.querySelector(".a-main");
      if (m) m.innerHTML = '<div class="notice warn">Vai trò <strong>Nhân viên bán hàng</strong> không có quyền xem trang này (cần Quản trị viên). Đổi vai trò ở góc trên bên phải để xem.</div>';
    }
  }

  fillIcons();

  /* Chọn nhanh (chip, ô màu, option) cho bản vẽ: cập nhật cả trạng thái đọc được bởi trình đọc màn hình */
  document.addEventListener("click", function (e) {
    var chip = e.target.closest("[data-pick]");
    if (chip && !chip.classList.contains("off")) {
      var g = chip.getAttribute("data-pick");
      document.querySelectorAll('[data-pick="' + g + '"]').forEach(function (x) {
        x.classList.remove("on");
        if (x.hasAttribute("aria-pressed")) x.setAttribute("aria-pressed", "false");
      });
      chip.classList.add("on");
      if (chip.hasAttribute("aria-pressed")) chip.setAttribute("aria-pressed", "true");
      var inp = chip.querySelector("input[type=radio]");
      if (inp) inp.checked = true;
    }
  });
})();
