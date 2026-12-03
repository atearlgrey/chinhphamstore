# Cửa hàng trực tuyến

Website bán hàng của một cửa hàng duy nhất (một kho), bán nhiều ngành hàng, nhận đơn từ khách có hoặc không có tài khoản và do nhân viên xử lý từ xác nhận đến giao hàng.

## Language

### Con người

**Khách hàng**:
Người đặt **Đơn hàng**, được nhận diện duy nhất bằng số điện thoại. Có thể có hoặc không có **Tài khoản**.
_Avoid_: User, người dùng, khách vãng lai

**Tài khoản**:
Đăng nhập của một **Khách hàng**, tạo sau khi xác thực OTP trên đúng số điện thoại của họ. Khi tạo, lịch sử **Đơn hàng** cũ cùng số điện thoại được gộp vào.
_Avoid_: Customer, hồ sơ

**Quản trị viên**:
Nhân viên nội bộ có toàn quyền, duy nhất được xem **Giá vốn** và lợi nhuận.
_Avoid_: Admin (khi nói về vai trò)

**Nhân viên bán hàng**:
Nhân viên nội bộ gọi xác nhận **Đơn hàng**, nhập kho, soạn và cân hàng. Không xem được **Giá vốn**.
_Avoid_: Sales, thu ngân

### Đơn hàng

**Đơn hàng**:
Yêu cầu mua hàng đầy đủ (hàng, tên, số điện thoại, địa chỉ) của một **Khách hàng**, ở trạng thái chờ xác nhận cho đến khi **Nhân viên bán hàng** gọi điện.
_Avoid_: Order, giao dịch, yêu cầu gọi lại

### Hàng hóa

**Sản phẩm**:
Mặt hàng bán trong cửa hàng, thuộc bất kỳ ngành hàng nào. Mỗi sản phẩm tự bật hoặc tắt ba tính chất: có **Biến thể**, có hạn dùng (quản lý theo **Lô hàng**), bán theo cân (**Hàng cân**).
_Avoid_: Hàng hóa, item

**Biến thể**:
Một phiên bản của **Sản phẩm** khác nhau về size hoặc màu, có mã SKU, giá và tồn kho riêng.
_Avoid_: Variant, phân loại

**Giữ chỗ**:
Phần tồn kho dành cho một **Đơn hàng** đã xác nhận nhưng chưa soạn xong; chỉ trừ hẳn khi soạn hàng xong.
_Avoid_: Khóa hàng, trừ tạm

**Hàng cân**:
Hàng tính giá theo khối lượng thực tế, khách đặt khối lượng dự kiến và tiền chốt theo số cân thật khi soạn hàng.
_Avoid_: Hàng tươi sống

**Giá tạm tính**:
Số tiền của **Hàng cân** tính theo khối lượng dự kiến, trước khi cân thực tế.
_Avoid_: Giá ước tính

**Gói hàng**:
Một cách đóng bán của cùng một sản phẩm (lẻ, lốc, thùng), có giá riêng nhưng dùng chung một tồn kho.
_Avoid_: Quy cách, đơn vị

**Set hàng**:
Tổ hợp nhiều sản phẩm khác nhau bán chung một giá, không có tồn kho riêng; bán một set thì trừ tồn từng món bên trong.
_Avoid_: Combo, bundle

**Lô hàng**:
Một lần nhập hàng của một nhà cung cấp, có hạn dùng và **Giá vốn** riêng. Xuất theo lô hết hạn trước trước.
_Avoid_: Batch, đợt nhập

**Giá vốn**:
Giá nhập của **Lô hàng**; lợi nhuận một **Đơn hàng** tính theo giá vốn của đúng lô đã xuất.
_Avoid_: Giá gốc, giá nhập
