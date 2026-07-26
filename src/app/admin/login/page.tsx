'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { signInWithEmailAndPassword, onAuthStateChanged } from 'firebase/auth';
import { Eye, EyeOff } from 'lucide-react';
import { getAuthClient, isFirebaseConfigured } from '@/lib/firebase';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  // If already authenticated, redirect to admin
  useEffect(() => {
    if (isFirebaseConfigured) {
      const auth = getAuthClient();
      if (!auth) return;
      const unsubscribe = onAuthStateChanged(auth, (user) => {
        if (user) router.push('/admin');
      });
      return () => unsubscribe();
    }

    // Legacy mock session (only while Firebase is not configured)
    const token = localStorage.getItem('swk_admin_token');
    if (token === 'authenticated') {
      router.push('/admin');
    }
  }, [router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (!isFirebaseConfigured) {
      // Mock fallback so the console stays usable before Firebase setup
      setTimeout(() => {
        if (email === 'admin' && password === 'admin123') {
          localStorage.setItem('swk_admin_token', 'authenticated');
          router.push('/admin');
        } else {
          setError('INVALID CREDENTIALS');
          setLoading(false);
        }
      }, 500);
      return;
    }

    try {
      const auth = getAuthClient();
      if (!auth) throw new Error('Firebase Auth unavailable');
      await signInWithEmailAndPassword(auth, email.trim().toLowerCase(), password);
      router.push('/admin');
    } catch (err) {
      const code =
        err && typeof err === 'object' && 'code' in err
          ? String((err as { code: string }).code)
          : '';

      if (code === 'auth/invalid-credential' || code === 'auth/wrong-password' || code === 'auth/user-not-found') {
        setError('INVALID EMAIL OR PASSWORD');
      } else if (code === 'auth/too-many-requests') {
        setError('TOO MANY ATTEMPTS — TRY AGAIN LATER');
      } else if (code === 'auth/invalid-email') {
        setError('ENTER A VALID EMAIL ADDRESS');
      } else if (code === 'auth/user-disabled') {
        setError('THIS ACCOUNT HAS BEEN DISABLED');
      } else if (code === 'auth/network-request-failed') {
        setError('NETWORK ERROR — CHECK YOUR CONNECTION');
      } else {
        setError('INVALID EMAIL OR PASSWORD');
      }
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen w-full bg-white flex flex-col justify-center items-center px-6 py-12">
      
      {/* Home Link */}
      <Link 
        href="/" 
        className="absolute top-8 left-8 font-sans text-[10px] tracking-[0.25em] text-black/60 hover:text-black uppercase transition-colors"
      >
        ← RETURN TO MAIN SITE
      </Link>

      <div className="w-full max-w-md bg-black/2.5 border border-black/10 p-8 sm:p-12 space-y-8">
        
        <div className="text-center space-y-3">
          <img
            src="/swk-logo.png"
            alt="SwK Event Planner"
            className="h-20 w-auto object-contain mx-auto"
          />
          <h1 className="font-serif text-3xl font-bold text-black tracking-widest uppercase">CONSOLE</h1>
        </div>

        {error && (
          <div className="bg-red-950/10 border border-red-900/20 text-red-900 text-xs py-3 px-4 text-center uppercase tracking-wider">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-6" autoComplete="off">
          
          {/* Email */}
          <div>
            <label htmlFor="login-email" className="block font-sans text-[10px] tracking-[0.2em] uppercase text-black/60 mb-2">
              {isFirebaseConfigured ? 'EMAIL ADDRESS' : 'USERNAME'}
            </label>
            <input
              id="login-email"
              type={isFirebaseConfigured ? 'email' : 'text'}
              required
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={isFirebaseConfigured ? 'admin@swkeventplanner.ae' : 'admin'}
              className="w-full bg-transparent border-b border-black/20 focus:border-black py-2 text-sm font-sans focus:outline-none placeholder:text-black/30 transition-colors"
            />
          </div>

          {/* Password */}
          <div>
            <label htmlFor="login-password" className="block font-sans text-[10px] tracking-[0.2em] uppercase text-black/60 mb-2">
              PASSWORD
            </label>
            <div className="relative">
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                required
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-transparent border-b border-black/20 focus:border-black py-2 pr-10 text-sm font-sans focus:outline-none placeholder:text-black/30 transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-0 top-1/2 -translate-y-1/2 p-1 text-black/40 hover:text-black transition-colors"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {/* Submit */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-black text-white hover:bg-neutral-900 disabled:bg-neutral-800 text-xs font-sans tracking-[0.25em] font-semibold py-4 uppercase transition-all duration-300 border border-black hover:bg-transparent hover:text-black"
            >
              {loading ? 'AUTHENTICATING...' : 'AUTHENTICATE'}
            </button>
          </div>
        </form>

        <div className="text-center">
          <p className="text-[9px] tracking-widest text-black/40 uppercase">
            {isFirebaseConfigured
              ? 'SECURED BY FIREBASE AUTHENTICATION'
              : 'FIREBASE NOT CONFIGURED • MOCK ACCESS: admin / admin123'}
          </p>
        </div>

      </div>
    </main>
  );
}
