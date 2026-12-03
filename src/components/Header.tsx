import { FormEvent, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router";
import { useCart } from "../hooks/useCart";

export default function Header() {
  const { count } = useCart();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const search = (event: FormEvent) => {
    event.preventDefault();
    navigate(query.trim() ? `/?q=${encodeURIComponent(query.trim())}` : "/");
  };
  return <>
    <div className="announcement"><span>Giao hàng miễn phí cho đơn từ 1.000.000đ</span><span>Vẻ đẹp Việt trong từng thiết kế</span></div>
    <header className="legacy-header"><div className="legacy-nav-wrap">
      <Link to="/" className="legacy-brand">SẮC VIỆT</Link>
      <nav className="legacy-nav" aria-label="Điều hướng chính">
        <NavLink to="/" end>Trang chủ</NavLink><NavLink to="/category/Nữ">Nữ</NavLink><NavLink to="/category/Nam">Nam</NavLink><NavLink to="/collections">Bộ sưu tập</NavLink><NavLink to="/sale">Sale</NavLink><NavLink to="/about">Câu chuyện</NavLink>
      </nav>
      <div className="legacy-actions"><form className="legacy-search" role="search" onSubmit={search}><span aria-hidden="true">⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Tìm sản phẩm" placeholder="Tìm sản phẩm..." /></form><Link className="legacy-cart" to="/cart" aria-label="Giỏ hàng"><span>Giỏ hàng</span><b>{count}</b></Link></div>
    </div></header>
  </>;
}
