import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router";
import type { Product } from "../data/products";
import { getProducts } from "../services/productService";
import { filterProducts, getCategories, type SortOrder } from "../utils/product";
import ProductList from "../components/ProductList";
import SearchBar from "../components/SearchBar";

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]); const [loading, setLoading] = useState(true); const [error, setError] = useState("");
  const [searchParams] = useSearchParams(); const [keyword, setKeyword] = useState(searchParams.get("q") ?? ""); const [category, setCategory] = useState(""); const [sort, setSort] = useState<SortOrder | "">("");
  useEffect(() => { setKeyword(searchParams.get("q") ?? ""); }, [searchParams]);
  useEffect(() => { getProducts().then(setProducts).catch((err: Error) => setError(err.message)).finally(() => setLoading(false)); }, []);
  if (loading) return <p className="legacy-status">Đang tải những thiết kế mới...</p>; if (error) return <p className="legacy-status">{error}</p>;
  const visible = filterProducts(products, { keyword, category: category || undefined, sort: sort || undefined });
  return <>
    <section className="legacy-home-hero"><img src="/assets/sac-viet/ao-dai-ho-sen.png" alt="Áo dài Việt Nam bên phố cổ" /><div className="legacy-home-copy"><p className="legacy-kicker">BỘ SƯU TẬP MỚI</p><h1>Nét đẹp<br /><em>Áo dài Việt</em></h1><p>Những thiết kế đương đại mang âm hưởng văn hóa Việt, dành cho những khoảnh khắc thật riêng.</p><Link className="legacy-cta" to="/category/Nữ">Khám phá bộ sưu tập →</Link></div>
    </section>
    <section className="legacy-wrap legacy-tiles" aria-label="Danh mục"><Link to="/category/Nữ"><img src="/assets/sac-viet/lookbook-hue.png" alt="Trang phục nữ" /><span>Nữ <b>→</b></span></Link><Link to="/category/Nam"><img src="/assets/sac-viet/ao-dai-nam-xanh.png" alt="Trang phục nam" /><span>Nam <b>→</b></span></Link><Link to="/category/phu-kien"><img src="/assets/sac-viet/tui-luc-binh.png" alt="Phụ kiện thủ công" /><span>Phụ kiện <b>→</b></span></Link></section>
    <SearchBar keyword={keyword} category={category} sort={sort} categories={getCategories(products)} onKeywordChange={setKeyword} onCategoryChange={setCategory} onSortChange={setSort} />
    <ProductList title="Thiết kế dành cho bạn" items={visible} />
    <section className="legacy-editorial"><img src="/assets/sac-viet/nghe-nhan-lua.png" alt="Nghệ nhân vẽ lụa" /><div><p className="legacy-kicker">CHUYỆN TỪ LÀNG NGHỀ</p><h2>Chạm vào<br /><em>hồn Việt</em></h2><p>Từ bàn tay người thợ đến những thiết kế giàu cảm xúc, mỗi sản phẩm là một câu chuyện được mặc lên người.</p><Link className="legacy-cta" to="/about">Khám phá câu chuyện →</Link></div></section>
    <section className="legacy-news legacy-wrap"><div className="legacy-section-title"><div><p className="legacy-kicker">SẮC VIỆT JOURNAL</p><h2>Gìn giữ nét đẹp Việt</h2></div><Link to="/about">Xem mọi câu chuyện →</Link></div><div className="legacy-news-grid"><article><img src="/assets/sac-viet/ao-dai-ho-sen.png" alt="Áo dài bên hồ sen" /><p>ÁO DÀI · 12.11.2026</p><h3>Vì sao áo dài luôn là lựa chọn đầy tự hào?</h3><a href="#news">Đọc câu chuyện →</a></article><article><img src="/assets/sac-viet/nghe-nhan-lua.png" alt="Nghệ nhân lụa" /><p>VĂN HÓA · 05.11.2026</p><h3>Áo dài nam: vẻ lịch lãm của trang phục Việt</h3><a href="#news">Đọc câu chuyện →</a></article><article><img src="/assets/sac-viet/tui-luc-binh.png" alt="Nghề thủ công lục bình" /><p>LÀNG NGHỀ · 28.10.2026</p><h3>Nét mộc mạc từ những sợi lục bình đan tay</h3><a href="#news">Đọc câu chuyện →</a></article></div></section>
    <section className="legacy-tiktok"><div className="legacy-wrap"><div className="legacy-tiktok-title"><div><p className="legacy-kicker">THEO DÕI CHÚNG TÔI</p><h2>Trên TikTok <em>@sacviet.official</em></h2></div><a href="#tiktok">Xem TikTok ↗</a></div><div className="legacy-video-grid"><article><img src="/assets/sac-viet/ao-dai-nam-xanh.png" alt="Video áo dài nam" /><span>▶</span><b>Áo dài đồ và những thước phim đầu xuân</b></article><article><img src="/assets/sac-viet/lookbook-hue.png" alt="Video phối áo dài" /><span>▶</span><b>Một ngày diện áo dài cách tân xuống phố</b></article><article><img src="/assets/sac-viet/ao-dai-nam-do.png" alt="Video áo dài lễ phục" /><span>▶</span><b>Phối áo dài nam cùng khăn đóng truyền thống</b></article><article><img src="/assets/sac-viet/editorial-hoi-an.png" alt="Video phố Hội" /><span>▶</span><b>Khám phá vẻ đẹp áo dài nơi phố Hội</b></article></div></div></section>
  </>;
}
