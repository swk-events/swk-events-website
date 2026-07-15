'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function AdminLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  // If already authenticated, redirect to admin
  useEffect(() => {
    const token = localStorage.getItem('swk_admin_token');
    if (token === 'authenticated') {
      router.push('/admin');
    }
  }, [router]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Mock Authentication check
    setTimeout(() => {
      if (username === 'admin' && password === 'admin123') {
        localStorage.setItem('swk_admin_token', 'authenticated');
        router.push('/admin');
      } else {
        setError('INVALID CREDENTIALS PROVIDE BY SYSTEM');
        setLoading(false);
      }
    }, 800);
  };

  return (
    <main className="min-h-screen w-full bg-[#C5BBB3] flex flex-col justify-center items-center px-6 py-12">
      
      {/* Home Link */}
      <Link 
        href="/" 
        className="absolute top-8 left-8 font-sans text-[10px] tracking-[0.25em] text-black/60 hover:text-black uppercase transition-colors"
      >
        ← RETURN TO MAIN SITE
      </Link>

      <div className="w-full max-w-md bg-black/2.5 border border-black/10 p-8 sm:p-12 space-y-8">
        
        <div className="text-center space-y-2">
          <span className="block font-sans text-[9px] tracking-[0.35em] text-black/50 uppercase">SwK EVENT PLANNER SYSTEM</span>
          <h1 className="font-serif text-3xl font-light text-black tracking-widest uppercase">CONSOLE</h1>
        </div>

        {error && (
          <div className="bg-red-950/10 border border-red-900/20 text-red-900 text-xs py-3 px-4 text-center uppercase tracking-wider">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-6">
          
          {/* Username */}
          <div>
            <label htmlFor="login-username" className="block font-sans text-[10px] tracking-[0.2em] uppercase text-black/60 mb-2">
              USERNAME
            </label>
            <input
              id="login-username"
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="admin"
              className="w-full bg-transparent border-b border-black/20 focus:border-black py-2 text-sm font-sans focus:outline-none placeholder:text-black/30 transition-colors"
            />
          </div>

          {/* Password */}
          <div>
            <label htmlFor="login-password" className="block font-sans text-[10px] tracking-[0.2em] uppercase text-black/60 mb-2">
              PASSWORD
            </label>
            <input
              id="login-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="admin123"
              className="w-full bg-transparent border-b border-black/20 focus:border-black py-2 text-sm font-sans focus:outline-none placeholder:text-black/30 transition-colors"
            />
          </div>

          {/* Submit */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-black text-white hover:bg-neutral-900 disabled:bg-neutral-800 text-xs font-sans tracking-[0.25em] font-semibold py-4 uppercase transition-all duration-300 border border-black hover:bg-transparent hover:text-black"
            >
              {loading ? 'AUTHENTICATING LOGINS...' : 'AUTHENTICATE'}
            </button>
          </div>
        </form>

        <div className="text-center">
          <p className="text-[9px] tracking-widest text-black/40 uppercase">
            MOCK SYSTEM ACCESS ONLY • admin / admin123
          </p>
        </div>

      </div>
    </main>
  );
}
