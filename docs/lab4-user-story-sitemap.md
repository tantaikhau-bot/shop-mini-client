# Lab 4 User story và sitemap Sắc Việt

## User story
- Là khách hàng, tôi muốn tìm kiếm và lọc thiết kế theo danh mục để tìm nhanh trang phục phù hợp.
- Là khách hàng, tôi muốn xem trang chi tiết sản phẩm để biết chất liệu, giá, tồn kho và mô tả trước khi mua.
- Là khách hàng, tôi muốn thêm sản phẩm vào giỏ từ nhiều trang để mua sắm thuận tiện.
- Là khách hàng, tôi muốn giỏ hàng vẫn còn khi tải lại trang để không phải chọn lại từ đầu.
- Là khách hàng, tôi muốn điều chỉnh số lượng hoặc xóa hết giỏ để chủ động kiểm soát đơn hàng.

## Sitemap
```text
/
├── /products/:id
├── /category/:name
├── /cart
├── /about
└── * (404)
```
Tất cả các route dùng chung Layout gồm Header, phần nội dung và Footer.
