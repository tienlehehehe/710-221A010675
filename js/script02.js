const form = document.getElementById('registerForm');
const message = document.getElementById('message');

form.addEventListener('submit', function(e) {
  e.preventDefault(); // ngăn reload

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;
  const terms = document.getElementById('terms').checked;

  // Validate email (regex đơn giản)
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    message.textContent = "Email không hợp lệ!";
    message.style.color = "red";
    return;
  }

  // Validate mật khẩu: >=8 ký tự, có hoa, thường, số
  const pwRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
  if (!pwRegex.test(password)) {
    message.textContent = "Mật khẩu phải >=8 ký tự, có chữ hoa, thường và số!";
    message.style.color = "red";
    return;
  }

  if (!terms) {
    message.textContent = "Bạn phải đồng ý điều khoản!";
    message.style.color = "red";
    return;
  }

  // Nếu hợp lệ → lưu vào LocalStorage
  const user = { name, email, password };
  localStorage.setItem('user', JSON.stringify(user));

  message.textContent = "Đăng ký thành công!";
  message.style.color = "green";

  form.reset();
});
