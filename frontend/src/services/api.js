// tiny API wrapper using fetch
const BASE = import.meta.env.VITE_API_URL || 'http://localhost:4000/api/v1';

function getToken() {
  return localStorage.getItem('auth_token');
}

function setToken(token) {
  if (token) localStorage.setItem('auth_token', token);
  else localStorage.removeItem('auth_token');
}

async function request(path, { method = 'GET', body, headers = {}, auth = true } = {}) {
  const url = `${BASE}${path}`;
  const init = { method, headers: { 'Content-Type': 'application/json', ...headers } };
  if (auth) {
    const token = getToken();
    if (token) init.headers['Authorization'] = `Bearer ${token}`;
  }
  if (body) init.body = JSON.stringify(body);
  const res = await fetch(url, init);
  const text = await res.text();
  let data = null;
  try { data = text ? JSON.parse(text) : null; } catch { data = text; }
  if (!res.ok) {
    const error = data?.error || data?.message || `HTTP ${res.status}`;
    const err = new Error(error);
    err.status = res.status;
    err.body = data;
    throw err;
  }
  return data;
}

export async function register({ name, email, password }) {
  return request('/auth/register', { method: 'POST', body: { name, email, password }, auth: false });
}

export async function login({ email, password }) {
  return request('/auth/login', { method: 'POST', body: { email, password }, auth: false });
}

export function logout() {
  setToken(null);
}

export function saveToken(accessToken) {
  setToken(accessToken);
}

// Tasks
export async function fetchTasks() {
  return request('/tasks', { method: 'GET' });
}

export async function createTask(payload) {
  return request('/tasks', { method: 'POST', body: payload });
}

export async function updateTask(id, payload) {
  return request(`/tasks/${id}`, { method: 'PUT', body: payload });
}

export async function deleteTask(id) {
  return request(`/tasks/${id}`, { method: 'DELETE' });
}


