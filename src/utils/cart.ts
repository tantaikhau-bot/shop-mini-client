import type { Product } from "../data/products";
export type CartItem = { product: Product; quantity: number };
export function addToCart(cart: CartItem[], product: Product, quantity = 1): CartItem[] { const existing = cart.find((item) => item.product.id === product.id); return existing ? cart.map((item) => item.product.id === product.id ? { ...item, quantity: item.quantity + quantity } : item) : [...cart, { product, quantity }]; }
export function removeFromCart(cart: CartItem[], productId: number): CartItem[] { return cart.filter((item) => item.product.id !== productId); }
export function updateQuantity(cart: CartItem[], productId: number, quantity: number): CartItem[] { return quantity <= 0 ? removeFromCart(cart, productId) : cart.map((item) => item.product.id === productId ? { ...item, quantity } : item); }
export function countItems(cart: CartItem[]): number { return cart.reduce((sum, item) => sum + item.quantity, 0); }
export function calcTotal(cart: CartItem[]): number { return cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0); }
