import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login, saveToken } from '../services/api';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState(null);
  const nav = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setMsg(null);
    try {
      const data = await login(form);
      saveToken(data.accessToken);
      nav('/dashboard');
    } catch (err) {
      setMsg({ type: 'error', text: err.message || 'Login failed' });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-md bg-white p-8 rounded-xl shadow">
      <h2 className="text-2xl font-semibold mb-3">Welcome back</h2>
      <p className="text-sm text-gray-500 mb-6">Log in to manage your tasks securely.</p>

      {msg && (
        <div className={`p-3 rounded-md mb-4 text-sm ${msg.type === 'error' ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'}`}>
          {msg.text}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-200"
          placeholder="Email"
          type="email"
          value={form.email}
          onChange={e => setForm({ ...form, email: e.target.value })}
          required
        />
        <input
          className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-200"
          placeholder="Password"
          type="password"
          value={form.password}
          onChange={e => setForm({ ...form, password: e.target.value })}
          required
        />

        <div className="flex items-center justify-between">
          <button className="btn bg-indigo-600 text-white border-transparent hover:bg-indigo-700" type="submit" disabled={loading}>
            {loading ? 'Logging in...' : 'Log in'}
          </button>

          <button type="button" onClick={() => nav('/register')} className="text-sm text-gray-600 hover:underline">
            Create an account
          </button>
        </div>
      </form>
    </div>
  );
}
