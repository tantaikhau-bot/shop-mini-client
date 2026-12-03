import { Route, Routes } from "react-router";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import ProductDetailPage from "./pages/ProductDetailPage";
import CartPage from "./pages/CartPage";
import AboutPage from "./pages/AboutPage";
import CategoryPage from "./pages/CategoryPage";
import NotFoundPage from "./pages/NotFoundPage";
import CollectionsPage from "./pages/CollectionsPage";
import SalePage from "./pages/SalePage";
export default function App() { return <Routes><Route element={<Layout />}><Route index element={<HomePage />} /><Route path="products/:id" element={<ProductDetailPage />} /><Route path="cart" element={<CartPage />} /><Route path="category/:name" element={<CategoryPage />} /><Route path="collections" element={<CollectionsPage />} /><Route path="sale" element={<SalePage />} /><Route path="about" element={<AboutPage />} /><Route path="*" element={<NotFoundPage />} /></Route></Routes>; }
