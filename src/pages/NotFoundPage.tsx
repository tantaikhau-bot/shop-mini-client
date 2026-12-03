import { Link } from "react-router";
export default function NotFoundPage() { return <section className="container status"><p className="eyebrow">404</p><h1>Không tìm thấy trang</h1><p>Đường dẫn này chưa có trong hành trình Sắc Việt.</p><Link className="button" to="/">Về trang chủ</Link></section>; }
