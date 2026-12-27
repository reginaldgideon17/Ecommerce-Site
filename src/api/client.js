const API_URL = import.meta.env.VITE_API_URL;

async function request(path, options = {}) {
  // Read the token on every call, because it appears after the user logs in.
  const token = localStorage.getItem("token");
  const headers = { ...options.headers };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  if (options.body) {
    headers["Content-Type"] = "application/json";
  }

  const response = await fetch(`${API_URL}${path}`, { ...options, headers });
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const error = new Error(data.message || "Request failed");
    error.status = response.status; // lets callers tell a 401 from a network problem
    throw error;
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

// ---- Auth ----
export const registerUser = (body) =>
  request("/auth/register", { method: "POST", body: JSON.stringify(body) });

export const loginUser = (body) =>
  request("/auth/login", { method: "POST", body: JSON.stringify(body) });

export const fetchMe = () => request("/auth/me");