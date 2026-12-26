const API_URL = import.meta.env.VITE_API_URL;

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, options);
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || "Request failed");
  }
  return data;
}
export function normalizeProduct(row) {
  return {
    id: row.id,
    name: row.name,
    brand: row.brand,
    category: row.category,
    categorySlug: row.category_slug,
    color: row.color,
    price: Number(row.price),
    oldPrice: row.old_price == null ? undefined : Number(row.old_price),
    rating: Number(row.rating),
    reviews: row.reviews,
    badge: row.badge,
    image: row.image,
    description: row.description,
  };
}
export async function fetchProducts() {
  const products = await request("/products");
  return products.map(normalizeProduct);
}
export const fetchProduct = async (id) =>
  normalizeProduct(await request(`/products/${id}`));
export const fetchCategories = () => request("/categories");
