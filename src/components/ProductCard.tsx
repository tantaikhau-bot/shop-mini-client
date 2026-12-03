import { Link } from "react-router";
import type { Product } from "../data/products";
import { formatPrice } from "../utils/format";
import { useCart } from "../hooks/useCart";

export default function ProductCard({ product }: { product: Product }) {
  const { add, items } = useCart();
  const quantity = items.find((item) => item.product.id === product.id)?.quantity ?? 0;
  const unavailable = product.stock === 0;
  return <article className="legacy-product-card"><Link to={`/products/${product.id}`} className="legacy-product-image"><img src={product.image} alt={product.name} />{unavailable && <span className="legacy-badge">Hết hàng</span>}</Link><div className="legacy-product-info"><p>{product.category}</p><Link to={`/products/${product.id}`}><h3>{product.name}</h3></Link><strong>{formatPrice(product.price)}</strong><button className="legacy-buy" disabled={unavailable || quantity >= product.stock} onClick={() => add(product)}>{unavailable ? "Hết hàng" : quantity >= product.stock ? "Đã đủ số lượng" : "Thêm vào giỏ"}</button></div></article>;
}
