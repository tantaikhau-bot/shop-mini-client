import { Link } from "react-router";
import type { Product } from "../data/products";
import { formatPrice } from "../utils/format";
import { useCart } from "../hooks/useCart";
export default function ProductCard({ product }: { product: Product }) { const { add, items } = useCart(); const inCart = items.find((item) => item.product.id === product.id)?.quantity ?? 0; const outOfStock = product.stock === 0; return <article className="product-card"><Link to={`/products/${product.id}`} className="product-photo"><img src={product.image} alt={product.name} />{outOfStock && <span>Hết hàng</span>}</Link><div className="product-content"><p>{product.category}</p><Link to={`/products/${product.id}`}><h3>{product.name}</h3></Link><strong>{formatPrice(product.price)}</strong><button className="button" disabled={outOfStock || inCart >= product.stock} onClick={() => add(product)}>{outOfStock ? "Hết hàng" : inCart >= product.stock ? "Đã đủ số lượng" : "Thêm vào giỏ"}</button></div></article>; }
