// Sentirx OS - Central API Client with live server connectivity, JWT auth & graceful local persistence

const getApiBase = () => {
  if (typeof window === 'undefined') return '/api';
  if (window.location.port === '8000') {
    return `${window.location.origin}/api`;
  }
  if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    return 'http://127.0.0.1:8000/api';
  }
  return '/api';
};

const API_BASE = getApiBase();

class ApiClient {
  constructor() {
    this.tokenKey = 'sentirx_access_token';
  }

  getToken() {
    try {
      return localStorage.getItem(this.tokenKey);
    } catch (e) {
      return null;
    }
  }

  setToken(token) {
    try {
      if (token) {
        localStorage.setItem(this.tokenKey, token);
      } else {
        localStorage.removeItem(this.tokenKey);
      }
    } catch (e) {}
  }

  clearToken() {
    try {
      localStorage.removeItem(this.tokenKey);
    } catch (e) {}
  }

  getHeaders() {
    const headers = { 'Content-Type': 'application/json' };
    const token = this.getToken();
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
    return headers;
  }

  async get(endpoint) {
    let timer;
    try {
      const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
      if (controller) {
        timer = setTimeout(() => controller.abort(), 1800);
      }
      const res = await fetch(`${API_BASE}${endpoint}`, {
        headers: this.getHeaders(),
        signal: controller ? controller.signal : undefined
      });
      if (timer) clearTimeout(timer);
      if (res.status === 401) {
        this.clearToken();
      }
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (e) {
      if (timer) clearTimeout(timer);
      console.warn(`[API] Fallback for ${endpoint}:`, e.message);
      return this.getLocalFallback(endpoint);
    }
  }

  async post(endpoint, data = {}) {
    try {
      const res = await fetch(`${API_BASE}${endpoint}`, {
        method: 'POST',
        headers: this.getHeaders(),
        body: JSON.stringify(data)
      });
      if (res.status === 401) {
        this.clearToken();
      }
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.detail || `HTTP ${res.status}`);
      }
      return await res.json();
    } catch (e) {
      console.warn(`[API] Local fallback POST for ${endpoint}:`, e.message);
      return this.mutateLocalFallback(endpoint, data);
    }
  }

  async patch(endpoint, data = {}) {
    try {
      const res = await fetch(`${API_BASE}${endpoint}`, {
        method: 'PATCH',
        headers: this.getHeaders(),
        body: JSON.stringify(data)
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (e) {
      console.warn(`[API] Local fallback PATCH for ${endpoint}:`, e.message);
      return data;
    }
  }

  async put(endpoint, data = {}) {
    try {
      const res = await fetch(`${API_BASE}${endpoint}`, {
        method: 'PUT',
        headers: this.getHeaders(),
        body: JSON.stringify(data)
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (e) {
      console.warn(`[API] Local fallback PUT for ${endpoint}:`, e.message);
      return data;
    }
  }

  async delete(endpoint) {
    try {
      const res = await fetch(`${API_BASE}${endpoint}`, {
        method: 'DELETE',
        headers: this.getHeaders()
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (e) {
      console.warn(`[API] Local fallback DELETE for ${endpoint}:`, e.message);
      return { status: 'success', deleted: true };
    }
  }

  getLocalFallback(endpoint) {
    const db = window.SentirxStore ? window.SentirxStore.state : null;
    if (!db) return null;
    if (endpoint === '/currentUser' || endpoint === '/auth/me') return db.currentUser;
    if (endpoint === '/employees') return db.employees;
    if (endpoint === '/leaderboard') return [...db.employees].sort((a,b) => b.monthlyPoints - a.monthlyPoints);
    if (endpoint === '/projects') return db.projects;
    if (endpoint.startsWith('/tasks')) return db.tasks;
    if (endpoint === '/decisions') return db.decisions;
    if (endpoint === '/leads') return db.leads;
    if (endpoint === '/invoices') return db.invoices;
    if (endpoint === '/audit') return db.auditEvents;
    if (endpoint === '/timesheets') return db.timesheets;
    if (endpoint === '/settings') return db.settings;
    return null;
  }

  mutateLocalFallback(endpoint, data) {
    if (endpoint.includes('/auth/login')) {
      const email = (data.email || 'alex.reed@sentirx.ai').toLowerCase();
      const isManager = email.includes('manager') || email.includes('alex') || email.includes('founder');
      const role = isManager ? 'Manager' : 'Employee';
      let name = 'Alex Reed';
      if (email.includes('priya')) name = 'Priya Nair';
      else if (email.includes('rahul')) name = 'Rahul Sharma';
      else if (!isManager) name = email.split('@')[0].replace('.', ' ').replace(/\b\w/g, l => l.toUpperCase());

      return {
        access_token: 'demo-jwt-token-' + Date.now(),
        token_type: 'bearer',
        user_id: 'usr_demo_' + Date.now(),
        role: role,
        email: email,
        name: name
      };
    }
    if (endpoint.includes('/auth/signup')) {
      const role = data.role === 'Manager' ? 'Manager' : 'Employee';
      const name = data.name || data.fullName || (data.email ? data.email.split('@')[0].replace('.', ' ').replace(/\b\w/g, l => l.toUpperCase()) : 'Squad Leader');
      return {
        access_token: 'demo-jwt-token-' + Date.now(),
        token_type: 'bearer',
        user_id: 'usr_reg_' + Date.now(),
        role: role,
        email: data.email || 'user@sentirx.ai',
        name: name
      };
    }
    return { success: true, ...data };
  }
}

var api = window.api = new ApiClient();
if (typeof globalThis !== 'undefined') {
  globalThis.api = window.api;
}

