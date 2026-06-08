const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

async function fetchApi(path: string, options?: RequestInit) {
  const res = await fetch(`${API}/api${path}`, {
    headers: { "Content-Type": "application/json", ...options?.headers },
    ...options,
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export const api = {
  products: {
    list: () => fetchApi("/products"),
    get: (slug: string) => fetchApi(`/products/${slug}`),
  },
  cart: {
    get: (token: string) => fetchApi("/cart", { headers: { Authorization: `Bearer ${token}` } }),
    add: (token: string, productId: string) =>
      fetchApi("/cart/add", { method: "POST", headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify({ productId }) }),
  },
  orders: {
    list: (token: string) => fetchApi("/orders", { headers: { Authorization: `Bearer ${token}` } }),
    checkout: (token: string) =>
      fetchApi("/orders/checkout", { method: "POST", headers: { Authorization: `Bearer ${token}` } }),
  },
  auth: {
    login: (email: string, password: string) =>
      fetchApi("/auth/login", { method: "POST", body: JSON.stringify({ email, password }) }),
    register: (email: string, password: string, name?: string) =>
      fetchApi("/auth/register", { method: "POST", body: JSON.stringify({ email, password, name }) }),
    me: (token: string) => fetchApi("/auth/me", { headers: { Authorization: `Bearer ${token}` } }),
  },
};
