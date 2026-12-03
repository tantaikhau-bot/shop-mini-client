import type { Product } from "../data/products";
export type SortOrder = "asc" | "desc";
export type ProductFilter = { keyword?: string; category?: string; maxPrice?: number; sort?: SortOrder };
export function getCategories(products: Product[]) { return [...new Set(products.map((product) => product.category))]; }
export function filterProducts(products: Product[], filter: ProductFilter = {}) { const { keyword = "", category, maxPrice, sort } = filter; const normalized = keyword.trim().toLowerCase(); const result = products.filter((product) => product.name.toLowerCase().includes(normalized) && (!category || product.category === category) && (maxPrice === undefined || product.price <= maxPrice)); return sort === "asc" ? [...result].sort((a, b) => a.price - b.price) : sort === "desc" ? [...result].sort((a, b) => b.price - a.price) : result; }
