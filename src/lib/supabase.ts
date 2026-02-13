import { createClient } from '@supabase/supabase-js';
import { projectId, publicAnonKey } from '/utils/supabase/info';

export const supabase = createClient(
  `https://${projectId}.supabase.co`,
  publicAnonKey
);

const baseUrl = `https://${projectId}.supabase.co/functions/v1/make-server-e9abba8b`;

export const api = {
  // Auth
  async signup(email: string, password: string, name: string) {
    const res = await fetch(`${baseUrl}/signup`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${publicAnonKey}`,
      },
      body: JSON.stringify({ email, password, name }),
    });
    return res.json();
  },

  async signin(email: string, password: string) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    return { data, error };
  },

  async signout() {
    const { error } = await supabase.auth.signOut();
    return { error };
  },

  async getSession() {
    const { data: { session }, error } = await supabase.auth.getSession();
    return { session, error };
  },

  async getUser(token: string) {
    const res = await fetch(`${baseUrl}/user`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    return res.json();
  },

  // Products
  async getProducts(params?: { category?: string; search?: string; sort?: string }) {
    const query = new URLSearchParams(params as any).toString();
    const res = await fetch(`${baseUrl}/products${query ? `?${query}` : ''}`, {
      headers: {
        'Authorization': `Bearer ${publicAnonKey}`,
      },
    });
    return res.json();
  },

  async getProduct(id: string) {
    const res = await fetch(`${baseUrl}/products/${id}`, {
      headers: {
        'Authorization': `Bearer ${publicAnonKey}`,
      },
    });
    return res.json();
  },

  async createProduct(product: any, token: string) {
    const res = await fetch(`${baseUrl}/products`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(product),
    });
    return res.json();
  },

  async updateProduct(id: string, product: any, token: string) {
    const res = await fetch(`${baseUrl}/products/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(product),
    });
    return res.json();
  },

  async deleteProduct(id: string, token: string) {
    const res = await fetch(`${baseUrl}/products/${id}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    return res.json();
  },

  // Categories
  async getCategories() {
    const res = await fetch(`${baseUrl}/categories`, {
      headers: {
        'Authorization': `Bearer ${publicAnonKey}`,
      },
    });
    return res.json();
  },

  async createCategory(category: any, token: string) {
    const res = await fetch(`${baseUrl}/categories`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(category),
    });
    return res.json();
  },

  // Orders
  async getOrders(token: string) {
    const res = await fetch(`${baseUrl}/orders`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    return res.json();
  },

  async createOrder(order: any, token: string) {
    const res = await fetch(`${baseUrl}/orders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(order),
    });
    return res.json();
  },

  async updateOrderStatus(id: string, status: string, token: string) {
    const res = await fetch(`${baseUrl}/orders/${id}/status`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({ status }),
    });
    return res.json();
  },

  // Reviews
  async getReviews(productId: string) {
    const res = await fetch(`${baseUrl}/products/${productId}/reviews`, {
      headers: {
        'Authorization': `Bearer ${publicAnonKey}`,
      },
    });
    return res.json();
  },

  async createReview(review: any, token: string) {
    const res = await fetch(`${baseUrl}/reviews`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(review),
    });
    return res.json();
  },

  // Stats
  async getStats(token: string) {
    const res = await fetch(`${baseUrl}/stats`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    return res.json();
  },
};
