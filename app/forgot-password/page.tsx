'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { supabase } from '../lib/supabase';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);

  const getURL = () => {
    let url =
      process?.env?.NEXT_PUBLIC_SITE_URL ??
      process?.env?.NEXT_PUBLIC_VERCEL_URL ??
      (typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000/');
    url = url.includes('http') ? url : `https://${url}`;
    url = url.charAt(url.length - 1) === '/' ? url : `${url}/`;
    return url;
  };

  const handleResetRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');
    setIsError(false);

    if (!email || !email.includes('@')) {
      setIsError(true);
      setMessage('Please enter a valid email address.');
      return;
    }

    setLoading(true);
    try {
      const redirectTo = `${getURL()}auth/callback?next=/update-password`;
      const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo });
      if (error) {
        setIsError(true);
        setMessage(error.message);
      } else {
        setIsError(false);
        setMessage('Password recovery link has been sent to your email address. Please check your inbox.');
      }
    } catch (err: unknown) {
      setIsError(true);
      setMessage(err instanceof Error ? err.message : 'An unexpected error occurred.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-[100dvh] w-full bg-[#05070A] text-white flex flex-col justify-between overflow-x-hidden">
      <div className="fixed inset-0 z-0 pointer-events-none">
        <img
          src="/images/stitch/auth-garage.png"
          alt="Stealth carbon racing car inside a dark pit garage"
          className="w-full h-full object-cover object-left md:object-center opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#05070A]/60 via-[#05070A]/55 to-[#05070A]/92" aria-hidden="true" />
      </div>

      <header className="relative z-10 max-w-[1440px] w-full mx-auto px-6 py-6 flex items-center">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 bg-[#FF1801] rounded-[2px] rotate-45 shrink-0" aria-hidden="true" />
          <div className="flex flex-col">
            <span className="font-display text-xl font-bold tracking-[0.06em] text-white leading-none">PADDOCK</span>
            <span className="font-label text-[10px] font-semibold tracking-[0.16em] text-[#94A3B8] uppercase leading-none mt-1">— Beyond the Race.</span>
          </div>
        </Link>
      </header>

      <main className="relative z-10 max-w-[1440px] w-full mx-auto px-4 sm:px-6 py-6 flex-1 flex items-center justify-center lg:justify-end">
        <div className="w-full max-w-[420px] bg-[#0C1017]/92 border border-[#2E3746] rounded-[10px] p-6 sm:p-7 space-y-5">
          <div>
            <span className="font-telemetry text-[10px] font-bold uppercase tracking-widest text-[#00F0FF]">Password Recovery</span>
            <h1 className="font-display text-[26px] font-bold text-white leading-tight mt-1">Reset password</h1>
            <p className="font-body text-xs text-[#94A3B8] mt-1">
              Enter your registered email address and we will send a secure recovery link.
            </p>
          </div>

          {message && (
            <div className={`p-3 rounded-[6px] border text-xs font-body ${
              isError ? 'bg-[#FF1801]/10 border-[#FF1801]/50 text-red-300' : 'bg-[#00FF9C]/10 border-[#00FF9C]/50 text-[#00FF9C]'
            }`}>
              {message}
            </div>
          )}

          <form onSubmit={handleResetRequest} className="space-y-4" autoComplete="off">
            <div className="space-y-1">
              <label htmlFor="resetEmail" className="block font-label text-xs font-semibold text-white">Email address</label>
              <input
                id="resetEmail"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="engineer@paddock.app"
                required
                disabled={loading}
                className="w-full h-11 px-3 bg-[#05070A] border border-[#2E3746] rounded-[6px] text-sm text-white placeholder-[#94A3B8]/60 focus:outline-none focus:border-[#00F0FF]"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full h-11 bg-[#FF1801] text-white font-label text-xs font-bold uppercase tracking-wider rounded-[6px] hover:opacity-90 disabled:opacity-50 cursor-pointer"
            >
              {loading ? 'Sending Recovery Link…' : 'Send Recovery Link'}
            </button>
          </form>

          <p className="text-center text-xs text-[#94A3B8]">
            <Link href="/" className="text-[#00F0FF] font-semibold hover:underline">
              ← Back to Sign In
            </Link>
          </p>
        </div>
      </main>

      <footer className="relative z-10 max-w-[1440px] w-full mx-auto px-6 py-5 text-[11px] font-telemetry font-bold uppercase tracking-[0.16em] text-[#94A3B8]">
        <span>Performance</span> <span className="text-[#FF1801] mx-1">•</span> <span>Precision</span> <span className="text-[#FF1801] mx-1">•</span> <span>Intelligence</span>
      </footer>
    </div>
  );
}
