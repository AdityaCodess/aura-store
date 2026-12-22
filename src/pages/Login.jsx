// src/pages/Login.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [err, setErr] = useState('');
  const navigate = useNavigate();

  const onSubmit = (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErr('Please enter a valid email address.');
      return;
    }
    if (pass.length < 6) {
      setErr('Password must be at least 6 characters.');
      return;
    }
    setErr('');
    navigate('/');
  };

  return (
    <main className="max-w-md mx-auto px-4 py-20">
      <h1 className="text-2xl font-semibold text-neutral-900 mb-6">Sign In</h1>
      <form onSubmit={onSubmit} className="space-y-4 border border-neutral-200 p-6 bg-white">
        <div>
          <label htmlFor="email" className="block text-xs uppercase tracking-wider text-neutral-600 mb-1">
            Email
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-neutral-300 px-3 py-2 text-sm focus:outline-none focus:border-neutral-900"
          />
        </div>
        <div>
          <label htmlFor="pass" className="block text-xs uppercase tracking-wider text-neutral-600 mb-1">
            Password
          </label>
          <input
            id="pass"
            type="password"
            value={pass}
            onChange={(e) => setPass(e.target.value)}
            className="w-full border border-neutral-300 px-3 py-2 text-sm focus:outline-none focus:border-neutral-900"
          />
        </div>
        {err && <p className="text-xs text-red-600">{err}</p>}
        <button
          type="submit"
          className="w-full bg-neutral-900 text-white py-2.5 text-xs uppercase tracking-wider hover:bg-neutral-800"
        >
          Login
        </button>
      </form>
    </main>
  );
}