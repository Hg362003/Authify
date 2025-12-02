import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { register } from '../services/api';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState(null);
  const nav = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setMsg(null);
    try {
      await register(form);
      setMsg({ type: 'success', text: 'Registration successful — please login.' });
      setTimeout(() => nav('/login'), 900);
    } catch (err) {
      setMsg({ type: 'error', text: err.message || 'Registration failed' });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-lg bg-white p-8 rounded-xl shadow">
      <h2 className="text-2xl font-semibold mb-3">Create account</h2>
      <p className="text-sm text-gray-500 mb-6">Sign up to start creating tasks and managing them securely.</p>

      {msg && (
        <div className={`p-3 rounded-md mb-4 text-sm ${msg.type === 'error' ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'}`}>
          {msg.text}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-200"
          placeholder="Full name"
          value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })}
          required
        />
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
          minLength={8}
        />

        <div className="flex items-center justify-between">
          <button
            className="btn bg-indigo-600 text-white border-transparent hover:bg-indigo-700"
            type="submit"
            disabled={loading}
          >
            {loading ? 'Registering...' : 'Create account'}
          </button>

          <button
            type="button"
            onClick={() => nav('/login')}
            className="text-sm text-gray-600 hover:underline"
          >
            Already have an account?
          </button>
        </div>
      </form>
    </div>
  );
}
