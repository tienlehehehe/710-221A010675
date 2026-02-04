const products = [
  { name: "Laptop Dell", price: 1500 },
  { name: "iPhone 14", price: 1200 },
  { name: "Tai nghe Sony", price: 200 },
  { name: "Chuột Logitech", price: 50 },
  { name: "Bàn phím cơ", price: 100 }
];

const productList = document.getElementById('productList');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const errorMsg = document.getElementById('errorMsg');

// Render danh sách sản phẩm
function renderProducts(list) {
  productList.innerHTML = '';
  list.forEach(p => {
    const div = document.createElement('div');
    div.classList.add('product');
    div.innerHTML = `<h3>${p.name}</h3><p>Giá: $${p.price}</p>`;
    productList.appendChild(div);
  });
}

// Tìm kiếm sản phẩm
function searchProduct() {
  const query = searchInput.value.trim().toLowerCase();
  errorMsg.textContent = '';

  if (query === '') {
    renderProducts(products);
    return;
  }

  const filtered = products.filter(p => p.name.toLowerCase().includes(query));

  if (filtered.length > 0) {
    renderProducts(filtered);
  } else {
    productList.innerHTML = '';
    errorMsg.textContent = 'Không tìm thấy sản phẩm nào!';
  }
}

searchBtn.addEventListener('click', searchProduct);

// Khởi tạo
renderProducts(products);
