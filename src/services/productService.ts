import type { Product } from "../data/products";
const DATA_URL = "/data/products.json";
export async function getProducts(): Promise<Product[]> { const response = await fetch(DATA_URL); if (!response.ok) throw new Error(`Không tải được sản phẩm (mã lỗi ${response.status}).`); return response.json() as Promise<Product[]>; }
export async function getProductById(id: number) { return (await getProducts()).find((product) => product.id === id); }
