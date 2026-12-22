// src/utils/api.js
const BASE = 'https://fakestoreapi.com';

export async function getProducts() {
  const res = await fetch(`${BASE}/products`);
  if (!res.ok) throw new Error('Failed to load products');
  return res.json();
}

export async function getCategories() {
  const res = await fetch(`${BASE}/products/categories`);
  if (!res.ok) throw new Error('Failed to load categories');
  return res.json();
}

export async function getByCategory(cat) {
  const res = await fetch(`${BASE}/products/category/${encodeURIComponent(cat)}`);
  if (!res.ok) throw new Error('Failed to load category');
  return res.json();
}

export async function getProduct(id) {
  const res = await fetch(`${BASE}/products/${id}`);
  if (!res.ok) throw new Error('Failed to load product');
  return res.json();
}