# Báo cáo môn Lập trình Web

---

## Phần 1: Lý thuyết

### 1. CSS: `position: absolute` vs `position: relative` (10 điểm)

- **`position: relative`**: phần tử giữ chỗ trong flow, có thể dịch chuyển so với vị trí gốc bằng `top`, `left`, `right`, `bottom`.  
  *Ví dụ*: đặt badge nhỏ lệch 5px trên card sản phẩm.

- **`position: absolute`**: phần tử bị loại khỏi flow, định vị dựa trên phần tử cha gần nhất có `position` khác `static`.  
  *Ví dụ*: overlay nút “Xem chi tiết” nằm chính giữa ảnh.

**Responsive layout**:  
- Dùng `relative` để giữ cấu trúc khi màn hình thay đổi.  
- Dùng `absolute` cho overlay, nhưng phải đặt trong container `relative`.

**Ảnh hưởng khi deploy**:  
- Nếu không chuẩn responsive, khi deploy lên GitHub Pages/Netlify sẽ vỡ layout trên mobile.  
- Cần test nhiều kích thước màn hình trước khi đưa lên hosting.

---

### 2. Quy trình đăng ký domain và cấu hình hosting (10 điểm)

- **Quy trình**:  
  1. Mua domain (Namecheap, Google Domains).  
  2. Chọn hosting (GitHub Pages, Netlify).  
  3. Cấu hình DNS (bản ghi A, CNAME) để trỏ domain về hosting.

- **Vai trò DNS**: ánh xạ tên miền (`mywebsite.com`) sang IP server hosting.

- **Công cụ hỗ trợ**:  
  - GitHub Pages: miễn phí, site tĩnh.  
  - Netlify: CI/CD, HTTPS tự động.

- **Rủi ro bảo mật**:  
  - Không bật HTTPS → dễ bị nghe lén.  
  - Sai DNS → nguy cơ phishing.  
  - Lộ repo private khi deploy.

---

### 3. JavaScript: `let`, `const`, `var` (10 điểm)

- **`var`**: function scope, hoisting.  
- **`let`**: block scope, hoisting nhưng có Temporal Dead Zone.  
- **`const`**: giống `let` nhưng không gán lại giá trị.

**Ví dụ lỗi**:
```javascript
console.log(x); // undefined
var x = 5;

console.log(y); // ReferenceError
let y = 10;
```

**Debug bằng Chrome DevTools**:  
- Tab Console để xem lỗi.  
- Tab Sources đặt breakpoint để kiểm tra scope.

---

### 4. Event Delegation trong JavaScript (10 điểm)

- **Khái niệm**: gắn listener vào phần tử cha, xử lý sự kiện nổi lên từ con qua `event.target`.

**Ví dụ**:
```html
<ul id="list">
  <li>Item 1</li>
  <li>Item 2</li>
</ul>
<script>
document.getElementById('list').addEventListener('click', function(e) {
  if (e.target.tagName === 'LI') {
    alert('Bạn chọn: ' + e.target.textContent);
  }
});
</script>
```

**Lợi ích**:  
- Giảm số lượng listener → hiệu suất tốt hơn.  
- Dễ quản lý danh sách động.  
- Kết hợp HTML/CSS để tối ưu trải nghiệm.

---

## Phần 2: Bài tập thực hành

### Bài tập 01: Tìm kiếm sản phẩm

**Logic xử lý input để tránh injection**:
- Dùng `trim()` loại bỏ khoảng trắng.  
- Dùng `toLowerCase()` để tìm kiếm không phân biệt hoa thường.  
- Không render trực tiếp input vào HTML → tránh XSS.  
- Chỉ render dữ liệu từ mảng sản phẩm.

**Tối ưu tìm kiếm**:
- Dùng `includes()` để tìm chuỗi con.  
- Với danh sách lớn: dùng debounce hoặc indexing.

---

### Bài tập 02: Form đăng ký

**Xử lý sự kiện submit**:
- Dùng `form.addEventListener('submit', e.preventDefault())`.  
- Validate bằng regex, nếu sai → báo lỗi.  
- Nếu hợp lệ → lưu vào LocalStorage, báo thành công.

**Bảo mật dữ liệu cục bộ**:
- LocalStorage chỉ lưu trên client, không mã hóa.  
- Không nên lưu mật khẩu thô, cần hash hoặc lưu token.  
- Input được xử lý bằng `trim()` và regex, tránh XSS.

---

### Bài tập 03: Countdown Timer

**Xử lý interval để tránh memory leak**:
- Dùng `setInterval(updateTimer, 1000)`.  
- Khi hết giờ → `clearInterval(interval)` để dừng.

**Animation khi còn <1 phút**:
- Thêm class `.warning` → đổi màu, blink.

**Modal alert**:
- Khi hết giờ → hiển thị modal (`display: flex`).  
- Có nút đóng để tắt modal.

**Triển khai Domain/Hosting**:
- Deploy lên GitHub Pages/Netlify → chạy dựa trên thời gian client.  
- Nếu cần đồng bộ server: lấy thời gian qua API, tính chênh lệch, khởi tạo `timeLeft` theo server.

---