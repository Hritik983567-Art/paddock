'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { supabase } from '../lib/supabase';
import { Icon } from '../components/ui/Icon';

export default function UpdatePasswordPage() {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');
    setIsError(false);

    if (password.length < 6) {
      setIsError(true);
      setMessage('Password must be at least 6 characters long.');
      return;
    }

    if (password !== confirmPassword) {
      setIsError(true);
      setMessage('Password confirmation does not match.');
      return;
    }

    setLoading(true);
    try {
      const { error } = await supabase.auth.updateUser({ password });
      if (error) {
        setIsError(true);
        setMessage(error.message);
      } else {
        setIsError(false);
        setMessage('Password updated successfully! Redirecting to Paddock…');
        setTimeout(() => router.push('/'), 1500);
      }
    } catch (err: unknown) {
      setIsError(true);
      setMessage(err instanceof Error ? err.message : 'Unable to update password right now.');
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
            <span className="font-telemetry text-[10px] font-bold uppercase tracking-widest text-[#00F0FF]">Security Key Update</span>
            <h1 className="font-display text-[26px] font-bold text-white leading-tight mt-1">Update password</h1>
            <p className="font-body text-xs text-[#94A3B8] mt-1">
              Set a new password (minimum 6 characters) to secure your Paddock account.
            </p>
          </div>

          {message && (
            <div className={`p-3 rounded-[6px] border text-xs font-body ${
              isError ? 'bg-[#FF1801]/10 border-[#FF1801]/50 text-red-300' : 'bg-[#00FF9C]/10 border-[#00FF9C]/50 text-[#00FF9C]'
            }`}>
              {message}
            </div>
          )}

          <form onSubmit={handleUpdatePassword} className="space-y-4" autoComplete="off">
            <div className="space-y-1">
              <label htmlFor="newPass" className="block font-label text-xs font-semibold text-white">New password</label>
              <div className="relative">
                <input
                  id="newPass"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter new password"
                  required
                  minLength={6}
                  disabled={loading}
                  className="w-full h-11 px-3 pr-10 bg-[#05070A] border border-[#2E3746] rounded-[6px] text-sm text-white placeholder-[#94A3B8]/60 focus:outline-none focus:border-[#00F0FF]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-white cursor-pointer"
                >
                  <Icon name={showPassword ? 'visibility_off' : 'visibility'} size={18} />
                </button>
              </div>
            </div>

            <div className="space-y-1">
              <label htmlFor="confirmPass" className="block font-label text-xs font-semibold text-white">Confirm new password</label>
              <input
                id="confirmPass"
                type={showPassword ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter new password"
                required
                minLength={6}
                disabled={loading}
                className="w-full h-11 px-3 bg-[#05070A] border border-[#2E3746] rounded-[6px] text-sm text-white placeholder-[#94A3B8]/60 focus:outline-none focus:border-[#00F0FF]"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full h-11 bg-[#FF1801] text-white font-label text-xs font-bold uppercase tracking-wider rounded-[6px] hover:opacity-90 disabled:opacity-50 cursor-pointer"
            >
              {loading ? 'Saving Password…' : 'Update Password'}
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
