import { useEffect, useState } from "react";
import type { Product } from "../data/products";
import ProductList from "../components/ProductList";
import { getProducts } from "../services/productService";

export default function SalePage() { const [products, setProducts] = useState<Product[]>([]); useEffect(() => { getProducts().then((all) => setProducts(all.filter((item) => item.id === 1 || item.id === 4 || item.id === 6))); }, []); return <><section className="legacy-sale-hero"><img src="/assets/sac-viet/lookbook-hue.png" alt="Áo dài cách tân" /><div><p className="legacy-kicker">ƯU ĐÃI SẮC VIỆT</p><h1>Ưu đãi<br /><em>đầu mùa</em></h1><p>Chọn những thiết kế Việt được yêu thích với mức giá đặc biệt.</p></div></section><ProductList title="Thiết kế đang ưu đãi" items={products} /></>; }
