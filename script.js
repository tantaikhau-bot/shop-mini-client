// Lấy các hàm dùng chung để phần giao diện bám sát tiện ích của Lab 2.
const { filterProducts, formatPrice, addToCart, removeFromCart, updateQuantity, countItems, calcTotal } = window.ShopUtils;

// Khai báo dữ liệu sản phẩm của trang chủ; stock được dùng để giới hạn số lượng trong giỏ.
const products = [
  { id: 1, name: "Áo dài đỏ", price: 890000, category: "Nữ", stock: 12, badge: "Mới", image: "https://images.unsplash.com/photo-1700548160116-5243e1bb36fa?auto=format&fit=crop&w=900&q=88" },
  { id: 2, name: "Áo dài cách tân xanh ngọc", price: 1890000, category: "Nữ", stock: 3, badge: "Bán chạy", image: "https://lamia.com.vn/storage/so-mi/huy08894.jpg" },
  { id: 3, name: "Áo dài nam xanh hoa văn", price: 1290000, category: "Nam", stock: 0, badge: "Mới", image: "https://i.etsystatic.com/39493965/r/il/30226d/6577983091/il_800x800.6577983091_f1qf.jpg" },
  { id: 4, name: "Áo dài đen tay voan", price: 1190000, category: "Nữ", stock: 5, badge: "", image: "https://i.vietgiaitri.com/2024/10/31/ao-dai-cach-tan-phong-cach-moi-cua-phu-nu-hien-dai-706-7305699.webp" },
  { id: 5, name: "Áo dài nam đỏ thêu rồng", price: 2990000, category: "Nam", stock: 8, badge: "Bán chạy", image: "https://aodaius.com/cdn/shop/files/red_1_bd50fe1d-68af-4be4-9f26-0c62685b30ae_1024x.jpg?v=1725517987" },
  { id: 6, name: "Túi xách lục bình đan", price: 1590000, category: "Phụ kiện", stock: 2, badge: "Mới", image: "https://comaycraft.com.vn/cdn/shop/files/CoMay7th5190-scaled_f3ada5a8-6ef9-4fb9-bc92-83fa6a7f6132.jpg?v=1760286675" }
];

// Dùng cùng khóa lưu với các trang khác để badge giỏ hàng luôn đồng bộ.
const CART_STORAGE_KEY = "lunora-cart-v2";

// Chuyển dữ liệu localStorage { id, quantity } thành CartItem { product, quantity } theo Lab 3.
function loadCart() {
  const savedItems = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || "[]");
  return savedItems.map((item) => ({ product: products.find((product) => product.id === item.id), quantity: item.quantity })).filter((item) => item.product);
}

// Đọc từ khóa từ URL để tìm kiếm ở trang con có thể chuyển người dùng về đúng kết quả trang chủ.
const queryKeyword = new URLSearchParams(window.location.search).get("q") || "";

// Gom toàn bộ trạng thái tương tác ở một nơi, tương đương các useState trong yêu cầu Lab 3.
let state = { cart: loadCart(), keyword: queryKeyword, category: "", maxPrice: "", sort: "", inStockOnly: false, showCart: false };

// Lưu phiên bản rút gọn của giỏ hàng để các trang tĩnh khác cũng có thể đọc được.
function saveCart(cart) {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart.map((item) => ({ id: item.product.id, quantity: item.quantity }))));
}

// Cập nhật state theo kiểu immutable, sau đó vẽ lại các phần phụ thuộc vào state.
function setState(patch) {
  state = { ...state, ...patch };
  saveCart(state.cart);
  render();
}

// Trả về HTML một thẻ sản phẩm và vô hiệu hóa nút mua khi sản phẩm đã hết hàng.
function productCard(product) {
  const outOfStock = product.stock === 0;
  const favorites = JSON.parse(localStorage.getItem("lunora-favorites") || "[]");
  const isFavorite = favorites.includes(product.id);
  return `<article class="product-card"><div class="product-image"><img src="${product.image}" alt="${product.name}" loading="lazy">${product.badge ? `<span class="badge">${product.badge}</span>` : ""}${outOfStock ? '<span class="stock-badge sold-out">Hết hàng</span>' : product.stock <= 5 ? `<span class="stock-badge">Còn ${product.stock} sản phẩm</span>` : ""}<button class="heart" data-favorite="${product.id}" aria-label="Thêm ${product.name} vào yêu thích">${isFavorite ? "♥" : "♡"}</button></div><h3>${product.name}</h3><p>${formatPrice(product.price)}</p>${outOfStock ? '<button class="buy-button" disabled>Hết hàng</button>' : `<button class="buy-button" data-add="${product.id}">Thêm vào giỏ</button>`}</article>`;
}

// Lọc danh sách theo keyword, danh mục, giá, sắp xếp và tùy chọn chỉ còn hàng.
function visibleProducts() {
  const filtered = filterProducts(products, { keyword: state.keyword, category: state.category || undefined, maxPrice: state.maxPrice ? Number(state.maxPrice) : undefined, sort: state.sort || undefined });
  return state.inStockOnly ? filtered.filter((product) => product.stock > 0) : filtered;
}

// Vẽ lại lưới sản phẩm chính và thông báo khi không có kết quả tìm kiếm.
function renderProducts() {
  const visible = visibleProducts();
  document.querySelector("#product-grid").innerHTML = visible.map(productCard).join("");
  document.querySelector("#home-product-count").textContent = `${visible.length} sản phẩm`;
  document.querySelector("#empty-products").hidden = visible.length !== 0;
}

// Vẽ khu vực tồn kho thấp để người dùng vẫn thấy thông tin stock theo Lab 3.
function renderLowStock() {
  const lowStockProducts = products.filter((product) => product.stock >= 1 && product.stock <= 5);
  document.querySelector("#low-stock-grid").innerHTML = lowStockProducts.map(productCard).join("");
}

// Đồng bộ giá trị các control để chúng là controlled inputs như yêu cầu bài lab.
function renderControls() {
  document.querySelector("#home-search").value = state.keyword;
  // Đồng bộ ô tìm kiếm nhỏ ở header với ô lọc lớn ở phần sản phẩm.
  document.querySelector("#header-search").value = state.keyword;
  document.querySelector("#home-price").value = state.maxPrice;
  document.querySelector("#home-sort").value = state.sort;
  document.querySelector("#home-stock").checked = state.inStockOnly;
  document.querySelectorAll("[data-home-filter]").forEach((button) => button.classList.toggle("active", (button.dataset.homeFilter === "all" ? "" : button.dataset.homeFilter) === state.category));
}

// Vẽ badge số lượng và panel giỏ hàng với nút tăng, giảm, xóa, làm trống.
function renderCart() {
  const panel = document.querySelector("#cart-panel");
  const backdrop = document.querySelector("#cart-backdrop");
  panel.classList.toggle("is-open", state.showCart);
  panel.setAttribute("aria-hidden", String(!state.showCart));
  backdrop.classList.toggle("is-visible", state.showCart);
  document.body.classList.toggle("cart-open", state.showCart);
  document.querySelector("#cart-count").textContent = countItems(state.cart);
  document.querySelector("#cart-total").textContent = formatPrice(calcTotal(state.cart));
  document.querySelector("#cart-panel-body").innerHTML = state.cart.length ? `<div class="cart-list">${state.cart.map((item) => `<article class="cart-panel-item"><img src="${item.product.image}" alt="${item.product.name}"><div><h3>${item.product.name}</h3><p>${formatPrice(item.product.price)}</p><div class="cart-quantity"><button data-quantity="${item.product.id}" data-next="${item.quantity - 1}" aria-label="Giảm số lượng">−</button><span>${item.quantity}</span><button data-quantity="${item.product.id}" data-next="${item.quantity + 1}" aria-label="Tăng số lượng" ${item.quantity >= item.product.stock ? "disabled" : ""}>+</button></div></div><button class="cart-remove" data-remove="${item.product.id}">Xóa</button></article>`).join("")}</div><button class="clear-cart" data-clear> Làm trống giỏ hàng </button>` : '<div class="cart-panel-empty"><p>Giỏ hàng của bạn đang trống.</p><button class="buy-button" data-close>Tiếp tục mua sắm</button></div>';
}

// Gọi các hàm render con sau mỗi thay đổi state để giao diện luôn đồng bộ.
function render() {
  renderControls();
  renderProducts();
  renderLowStock();
  renderCart();
}

// Dùng một bộ ảnh riêng cho từng khối nội dung để trang chủ không bị lặp hình.
function refreshVietnameseEditorialImages() {
  document.querySelector(".editorial > img").src = "assets/sac-viet/editorial-hoi-an.png";
  document.querySelector(".look > img").src = "assets/sac-viet/lookbook-hue.png";
  const journalImages = ["assets/sac-viet/ao-dai-ho-sen.png", "assets/sac-viet/nghe-nhan-lua.png", "assets/sac-viet/tui-luc-binh.png"];
  document.querySelectorAll(".journal-grid img").forEach((image, index) => { image.src = journalImages[index]; });
  const videoImages = ["https://3.bp.blogspot.com/-N5r6Hlq-ew8/VSaDdQuumlI/AAAAAAAAAbQ/jd58I4AsFuk/s1600/AO%2BDAI%2BGAM%2BXANH%2BDA%2BTROI.jpg", "https://inboundvietnam.com/files/images/Choi-o-dau/Vietnamese%20Traditional%20Costumes%20%284%29.jpg", "https://store.bbcosplay.com/news/2023/01/10/van-hoa-mac-cua-dan-ong-viet4.jpg", "https://fromvietnam.com.vn/uploads/plugin/product_items/556/1558580913-416750523-600.jpg"];
  document.querySelectorAll(".tiktok-video img").forEach((image, index) => { image.src = videoImages[index]; });
}

// Xử lý toàn bộ thao tác click bằng event delegation để cả sản phẩm render mới vẫn hoạt động.
document.addEventListener("click", (event) => {
  const target = event.target.closest("button");
  if (!target) return;
  if (target.matches("#cart-toggle")) setState({ showCart: !state.showCart });
  if (target.matches("#cart-close, #cart-backdrop, [data-close]")) setState({ showCart: false });
  if (target.matches("[data-home-filter]")) setState({ category: target.dataset.homeFilter === "all" ? "" : target.dataset.homeFilter });
  if (target.matches("[data-add]")) {
    const product = products.find((item) => item.id === Number(target.dataset.add));
    const inCart = state.cart.find((item) => item.product.id === product.id);
    if (!inCart || inCart.quantity < product.stock) setState({ cart: addToCart(state.cart, product), showCart: true });
  }
  if (target.matches("[data-quantity]")) {
    const productId = Number(target.dataset.quantity);
    const product = products.find((item) => item.id === productId);
    const nextQuantity = Math.min(Number(target.dataset.next), product.stock);
    setState({ cart: updateQuantity(state.cart, productId, nextQuantity) });
  }
  if (target.matches("[data-remove]")) setState({ cart: removeFromCart(state.cart, Number(target.dataset.remove)) });
  if (target.matches("[data-clear]")) setState({ cart: [] });
  if (target.matches("[data-favorite]")) {
    const productId = Number(target.dataset.favorite);
    const favorites = JSON.parse(localStorage.getItem("lunora-favorites") || "[]");
    const updatedFavorites = favorites.includes(productId) ? favorites.filter((id) => id !== productId) : [...favorites, productId];
    localStorage.setItem("lunora-favorites", JSON.stringify(updatedFavorites));
    render();
  }
});

// Cập nhật keyword ngay khi người dùng gõ để danh sách tìm kiếm phản hồi tức thời.
document.querySelector("#home-search").addEventListener("input", (event) => setState({ keyword: event.target.value }));

// Cho phép tìm trực tiếp từ ô ở góc phải và áp dụng cùng một keyword của state.
document.querySelector("#header-search").addEventListener("input", (event) => setState({ keyword: event.target.value }));

// Khi nhấn Enter tại ô header, đưa người dùng đến kết quả đã được lọc.
document.querySelector("#header-search").addEventListener("keydown", (event) => {
  if (event.key === "Enter") document.querySelector("#products").scrollIntoView({ behavior: "smooth" });
});

// Cập nhật mức giá tối đa đã chọn trong bộ lọc.
document.querySelector("#home-price").addEventListener("change", (event) => setState({ maxPrice: event.target.value }));

// Cập nhật thứ tự giá tăng hoặc giảm theo lựa chọn của người dùng.
document.querySelector("#home-sort").addEventListener("change", (event) => setState({ sort: event.target.value }));

// Bật hoặc tắt điều kiện chỉ hiển thị sản phẩm còn hàng.
document.querySelector("#home-stock").addEventListener("change", (event) => setState({ inStockOnly: event.target.checked }));

// Cho phép bốn thẻ danh mục Việt Nam lọc đúng sản phẩm tương ứng trên trang chủ.
document.querySelectorAll("[data-home-category]").forEach((link) => link.addEventListener("click", () => setState({ category: link.dataset.homeCategory })));

// Đóng panel khi người dùng bấm vào lớp nền tối bên ngoài giỏ hàng.
document.querySelector("#cart-backdrop").addEventListener("click", () => setState({ showCart: false }));

// Cập nhật năm ở footer trước lần render đầu tiên của trang.
document.querySelector("#year").textContent = new Date().getFullYear();

// Thay các ảnh trùng lặp bằng bộ ảnh SẮC VIỆT riêng cho từng khu vực.
refreshVietnameseEditorialImages();

// Render trạng thái khởi tạo ngay khi tải trang.
render();
