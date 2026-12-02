// Bản JavaScript dùng trực tiếp trên website tĩnh.
// Logic tương ứng với src/utils/format.ts và src/utils/product.ts của Lab 2.
window.ShopUtils = {
  formatPrice(value) {
    return value.toLocaleString("vi-VN") + " đ";
  },
  filterProducts(products, filter = {}) {
    const { keyword = "", category, maxPrice, sort } = filter;
    const normalizedKeyword = keyword.trim().toLowerCase();
    const result = products.filter((product) =>
      product.name.toLowerCase().includes(normalizedKeyword) &&
      (!category || product.category === category) &&
      (maxPrice === undefined || product.price <= maxPrice)
    );

    if (sort === "asc") return [...result].sort((a, b) => a.price - b.price);
    if (sort === "desc") return [...result].sort((a, b) => b.price - a.price);
    return result;
  },
  // Tạo mảng giỏ hàng mới, không thay đổi mảng cũ (immutable update).
  addToCart(cart, product) {
    const existingItem = cart.find((item) => item.product.id === product.id);
    return existingItem
      ? cart.map((item) => item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
      : [...cart, { product, quantity: 1 }];
  },
  // Xóa một dòng sản phẩm bằng id và trả về mảng mới.
  removeFromCart(cart, productId) {
    return cart.filter((item) => item.product.id !== productId);
  },
  // Cập nhật số lượng; số lượng bằng hoặc dưới 0 sẽ xóa sản phẩm.
  updateQuantity(cart, productId, quantity) {
    return quantity <= 0
      ? cart.filter((item) => item.product.id !== productId)
      : cart.map((item) => item.product.id === productId ? { ...item, quantity } : item);
  },
  // Cộng tổng số lượng để hiển thị badge trên biểu tượng giỏ hàng.
  countItems(cart) {
    return cart.reduce((total, item) => total + item.quantity, 0);
  },
  // Cộng tiền từng dòng sản phẩm để tính tổng tiền giỏ hàng.
  calcTotal(cart) {
    return cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
  }
};
