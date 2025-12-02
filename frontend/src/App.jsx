import React from 'react';
import { Outlet, Link } from 'react-router-dom';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="bg-white shadow-sm">
        <div className="mx-auto max-w-5xl px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <h1 className="text-2xl font-extrabold tracking-tight text-gray-800">Authify</h1>
            <nav className="space-x-4">
              <Link to="/dashboard" className="text-sm text-indigo-600 hover:underline">Dashboard</Link>
              <Link to="/login" className="text-sm text-indigo-600 hover:underline">Login</Link>
              <Link to="/register" className="text-sm text-indigo-600 hover:underline">Register</Link>
            </nav>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-10">
        <Outlet />
      </main>
    </div>
  );
}
