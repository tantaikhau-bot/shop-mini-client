import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import type { Product } from "../data/products";
import { getProducts } from "../services/productService";
import ProductList from "../components/ProductList";
export default function CategoryPage() { const { name = "" } = useParams(); const [products, setProducts] = useState<Product[]>([]); const [loading, setLoading] = useState(true); useEffect(() => { getProducts().then((all) => setProducts(all.filter((product) => product.category === name))).finally(() => setLoading(false)); }, [name]); if (loading) return <p className="container status">Đang tải danh mục...</p>; if (!products.length) return <div className="container status"><h2>Không tìm thấy danh mục</h2><Link to="/">← Về trang chủ</Link></div>; return <ProductList title={`Thiết kế ${name}`} items={products} />; }
