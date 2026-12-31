"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useAuth } from "../contexts/AuthContext";
import { supabase } from "../lib/supabase";
import { Icon } from "./ui/Icon";

export default function AuthGate() {
  const { login, register, loginWithGoogle } = useAuth();
  const [mode, setMode] = useState<"signin" | "signup" | "forgot" | "verify">("signin");
  const gsiInitializedRef = useRef(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [team, setTeam] = useState("Scuderia Ferrari / Paddock Telemetry");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [shake, setShake] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [resendMessage, setResendMessage] = useState("");
  const [isLocalhost, setIsLocalhost] = useState(false);

  const isSignUp = mode === "signup";

  useEffect(() => {
    const handleRejection = (event: PromiseRejectionEvent) => {
      const reason = event?.reason;
      const msg = String(reason?.message || reason || "");
      if (msg.includes("FedCM") || msg.includes("GSI_LOGGER") || msg.includes("signal is aborted")) {
        event.preventDefault();
        event.stopPropagation();
      }
    };

    if (typeof window !== "undefined") {
      const isDev = process.env.NODE_ENV === "development";
      const devBypassEnabled = process.env.NEXT_PUBLIC_ENABLE_DEV_AUTH_BYPASS === "true";
      const isLoopback = window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1";
      setIsLocalhost(isDev && devBypassEnabled && isLoopback);
      window.addEventListener("unhandledrejection", handleRejection);

      const urlParams = new URLSearchParams(window.location.search);
      const rawMsg = urlParams.get("auth_error") || urlParams.get("error_description") || urlParams.get("error");
      if (rawMsg) {
        const decoded = decodeURIComponent(rawMsg);
        window.history.replaceState({}, document.title, window.location.pathname);
        setTimeout(() => {
          setError(`Authentication Notice: ${decoded}`);
          setShake(true);
          setTimeout(() => setShake(false), 450);
        }, 0);
      }
    }

    async function fetchClientId() {
      if (gsiInitializedRef.current) return;
      try {
        const res = await fetch("/api/auth/google");
        const data = await res.json();
        const cid = data.clientId || process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || "";
        if (cid && typeof window !== "undefined") {
          const win = window as unknown as {
            google?: {
              accounts?: {
                id?: {
                  initialize: (opts: {
                    client_id: string;
                    use_fedcm_for_prompt?: boolean;
                    auto_select?: boolean;
                    callback: (res: { credential?: string }) => void;
                  }) => void;
                };
              };
            };
          };
          const initGsi = () => {
            if (win.google?.accounts?.id && !gsiInitializedRef.current) {
              try {
                gsiInitializedRef.current = true;
                win.google.accounts.id.initialize({
                  client_id: cid,
                  use_fedcm_for_prompt: false,
                  auto_select: false,
                  callback: async (response: { credential?: string }) => {
                    if (response.credential) {
                      setIsSubmitting(true);
                      const ok = await loginWithGoogle(response.credential);
                      if (!ok) {
                        setIsSubmitting(false);
                        setError("Google OAuth token verification failed.");
                      }
                    }
                  },
                });
              } catch {
                // ignore GSI init error
              }
            }
          };
          if (win.google?.accounts?.id) {
            initGsi();
          } else if (!document.getElementById("google-gsi-script")) {
            const script = document.createElement("script");
            script.id = "google-gsi-script";
            script.src = "https://accounts.google.com/gsi/client";
            script.async = true;
            script.defer = true;
            script.onload = initGsi;
            document.body.appendChild(script);
          }
        }
      } catch {
        // ignore
      }
    }
    fetchClientId();

    return () => {
      if (typeof window !== "undefined") {
        window.removeEventListener("unhandledrejection", handleRejection);
      }
    };
  }, [loginWithGoogle]);

  const getURL = () => {
    let url =
      process?.env?.NEXT_PUBLIC_SITE_URL ??
      process?.env?.NEXT_PUBLIC_VERCEL_URL ??
      (typeof window !== "undefined" ? window.location.origin : "http://localhost:3000/");
    url = url.includes("http") ? url : `https://${url}`;
    url = url.charAt(url.length - 1) === "/" ? url : `${url}/`;
    return url;
  };

  const triggerShake = () => {
    setShake(true);
    setTimeout(() => setShake(false), 450);
  };

  const switchMode = (next: "signin" | "signup" | "forgot" | "verify") => {
    setMode(next);
    setError("");
    setSuccessMsg("");
    setResendMessage("");
  };

  const handleDevQuickLogin = async () => {
    setIsSubmitting(true);
    setError("");
    try {
      const ok = await login("engineer@paddock.racing", "paddock2026", true, true);
      if (!ok) {
        setError("Local workstation login failed. Check the dev server.");
        triggerShake();
      }
    } catch {
      setError("Connection failed. Ensure local dev server is running.");
      triggerShake();
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleForgotSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccessMsg("");
    if (!email) {
      setError("Please enter your registered email address.");
      return;
    }
    setIsSubmitting(true);
    try {
      const { error: resetErr } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${getURL()}auth/callback?next=/update-password`,
      });
      if (resetErr) {
        setError(resetErr.message);
        triggerShake();
      } else {
        setSuccessMsg("Password reset link dispatched. Check your inbox.");
      }
    } catch {
      setError("Unable to send reset email right now.");
      triggerShake();
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === "forgot") {
      await handleForgotSubmit(e);
      return;
    }

    setError("");
    setSuccessMsg("");
    setIsSubmitting(true);

    const isLocal =
      typeof window !== "undefined" &&
      (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1");

    if (isSignUp) {
      const res = await register(name, email, password, team);
      if (res.success) {
        setIsSubmitting(false);
        return;
      }

      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
      if (!isLocal && supabaseUrl && !supabaseUrl.includes("placeholder")) {
        const { data, error: signUpErr } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: `${getURL()}auth/callback`,
            data: { full_name: name, team },
          },
        });
        if (signUpErr) {
          setError(signUpErr.message);
          setIsSubmitting(false);
          triggerShake();
          return;
        }
        if (data?.user && !data.session && !data.user.email_confirmed_at) {
          setIsSubmitting(false);
          setMode("verify");
          return;
        }
        if (data?.session) {
          await register(name, email, password, team);
          setIsSubmitting(false);
          return;
        }
      }

      setIsSubmitting(false);
      setError(res.message || "Registration failed. Please try again.");
      triggerShake();
      return;
    }

    // Sign In
    const isDevCred =
      isLocal &&
      (password === "paddock2026" ||
        email.toLowerCase() === "engineer@paddock.racing" ||
        email.toLowerCase() === "admin@paddock.f1" ||
        email.toLowerCase() === "dev@paddock.racing");

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    if (!isDevCred && supabaseUrl && !supabaseUrl.includes("placeholder")) {
      const { data, error: signInErr } = await supabase.auth.signInWithPassword({ email, password });
      if (signInErr) {
        const fallbackSuccess = await login(email, password, remember);
        if (fallbackSuccess) {
          setIsSubmitting(false);
          return;
        }
        if (signInErr.message.toLowerCase().includes("email not confirmed")) {
          setMode("verify");
        }
        setError(signInErr.message);
        setIsSubmitting(false);
        triggerShake();
        return;
      }
      if (data?.user && !data.user.email_confirmed_at && !data.session) {
        const fallbackSuccess = await login(email, password, remember);
        if (fallbackSuccess) {
          setIsSubmitting(false);
          return;
        }
        setError("Email address not confirmed. Please confirm your email before signing in.");
        setMode("verify");
        setIsSubmitting(false);
        triggerShake();
        return;
      }
    }

    const ok = await login(email, password, remember, isDevCred);
    if (!ok) {
      setIsSubmitting(false);
      setError("Invalid credentials provided. Please check your email and password.");
      triggerShake();
    }
  };

  const handleGoogleSignIn = async () => {
    setError("");
    setIsGoogleLoading(true);
    try {
      const { error: oauthError } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${getURL()}auth/callback`,
          queryParams: { access_type: "offline", prompt: "select_account consent" },
        },
      });
      if (oauthError) {
        setIsGoogleLoading(false);
        setError(`Google Sign-In Error: ${oauthError.message}`);
        triggerShake();
      }
    } catch (err: unknown) {
      setIsGoogleLoading(false);
      setError(`Google Sign-In Error: ${err instanceof Error ? err.message : "Unexpected error."}`);
      triggerShake();
    }
  };

  return (
    <div className="relative min-h-[100dvh] w-full bg-[#05070A] text-white flex flex-col justify-between overflow-x-hidden">
      {/* Garage Car Backdrop (Authentication Portal ONLY) */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <img
          src="/images/stitch/auth-garage.png"
          alt="Stealth carbon racing car inside a dark pit garage"
          className="w-full h-full object-cover object-left md:object-center opacity-75"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#05070A]/60 via-[#05070A]/55 to-[#05070A]/92"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#05070A]/90 via-transparent to-[#05070A]/50"
          aria-hidden="true"
        />
      </div>

      {/* Top Brand Header (Unchanged Paddock Mark) */}
      <header className="relative z-10 max-w-[1440px] w-full mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 bg-[#FF1801] rounded-[2px] rotate-45 shrink-0" aria-hidden="true" />
          <div className="flex flex-col">
            <span className="font-display text-xl font-bold tracking-[0.06em] text-white leading-none">
              PADDOCK
            </span>
            <span className="font-label text-[10px] font-semibold tracking-[0.16em] text-[#94A3B8] uppercase leading-none mt-1">
              — Beyond the Race.
            </span>
          </div>
        </div>
      </header>

      {/* Main Content Area: Right-aligned Auth Card on Desktop, Centered on Mobile/Tablet */}
      <main className="relative z-10 max-w-[1440px] w-full mx-auto px-4 sm:px-6 py-6 flex-1 flex items-center justify-center lg:justify-end">
        <div
          className={`w-full max-w-[420px] bg-[#0C1017]/92 border border-[#2E3746] rounded-[10px] p-6 sm:p-7 shadow-2xl ${
            shake ? "shake" : ""
          }`}
        >
          {/* Mode Tabs (Matches Stitch auth card tab strip) */}
          <div
            role="tablist"
            aria-label="Authentication modes"
            className="grid grid-cols-4 gap-1 bg-[#141923] border border-[#2E3746] rounded-[6px] p-1 mb-6"
          >
            {[
              { id: "signin", label: "Sign In" },
              { id: "signup", label: "Sign Up" },
              { id: "forgot", label: "Forgot" },
              { id: "verify", label: "Verify" },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={mode === t.id}
                onClick={() => switchMode(t.id as "signin" | "signup" | "forgot" | "verify")}
                className={`py-1.5 px-2 rounded-[4px] font-label text-[11px] font-semibold transition-colors cursor-pointer ${
                  mode === t.id
                    ? "bg-[#0C1017] text-white border border-[#2E3746]"
                    : "text-[#94A3B8] hover:text-white border border-transparent"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {mode === "verify" ? (
            <div className="space-y-4">
              <div>
                <h1 className="font-display text-2xl font-bold text-white">Verify your email</h1>
                <p className="font-body text-xs text-[#94A3B8] mt-1 leading-relaxed">
                  Confirm the verification link dispatched to your inbox before accessing Paddock.
                </p>
              </div>
              <div className="bg-[#141923] border border-[#2E3746] rounded-[6px] px-3 py-2.5 font-telemetry text-xs text-[#00FF9C] break-all">
                {email || "your registered email address"}
              </div>
              {resendMessage && (
                <div className="p-2.5 rounded-[6px] bg-[#141923] border border-[#2E3746] text-xs font-body text-[#00F0FF]">
                  {resendMessage}
                </div>
              )}
              <div className="space-y-2.5 pt-1">
                <button
                  type="button"
                  disabled={resendLoading}
                  onClick={async () => {
                    setResendLoading(true);
                    setResendMessage("");
                    try {
                      const { data, error: signErr } = await supabase.auth.signInWithPassword({ email, password });
                      if (data?.session) {
                        await login(email, password, remember);
                      } else if (signErr) {
                        setResendMessage(signErr.message);
                      } else {
                        setResendMessage("Email is not confirmed yet. Check your inbox or spam folder.");
                      }
                    } finally {
                      setResendLoading(false);
                    }
                  }}
                  className="w-full h-11 bg-[#FF1801] text-[#05070A] font-label text-xs font-bold uppercase tracking-wider rounded-[6px] hover:opacity-90 transition-opacity cursor-pointer"
                >
                  {resendLoading ? "Checking status…" : "I've Confirmed My Email"}
                </button>
                <button
                  type="button"
                  disabled={resendLoading || !email}
                  onClick={async () => {
                    setResendLoading(true);
                    setResendMessage("");
                    try {
                      const { error: resendErr } = await supabase.auth.resend({
                        type: "signup",
                        email,
                        options: { emailRedirectTo: `${getURL()}auth/callback` },
                      });
                      setResendMessage(resendErr ? resendErr.message : "Verification email re-sent.");
                    } finally {
                      setResendLoading(false);
                    }
                  }}
                  className="w-full h-10 bg-[#141923] border border-[#2E3746] hover:border-[#00F0FF] text-white font-label text-xs font-semibold rounded-[6px] transition-colors cursor-pointer disabled:opacity-50"
                >
                  Resend Verification Email
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" autoComplete="off">
              <div>
                <h1 className="font-display text-[26px] font-bold text-white leading-tight">
                  {mode === "signin"
                    ? "Welcome back"
                    : mode === "signup"
                    ? "Create account"
                    : "Reset password"}
                </h1>
                <p className="font-body text-xs text-[#94A3B8] mt-1 leading-relaxed">
                  {mode === "signin"
                    ? "Sign in to access your Paddock workspace, saved telemetry, and race intelligence."
                    : mode === "signup"
                    ? "Register your Paddock profile for standings, predictions, and saved analysis."
                    : "Enter your account email and we will send a password reset link."}
                </p>
              </div>

              {isLocalhost && mode === "signin" && (
                <div className="p-2.5 rounded-[6px] bg-[#141923] border border-[#2E3746] flex items-center justify-between gap-2">
                  <span className="font-telemetry text-[11px] font-semibold text-[#00F0FF] truncate">
                    Local Dev Workstation
                  </span>
                  <button
                    type="button"
                    id="devQuickLoginBtn"
                    onClick={handleDevQuickLogin}
                    disabled={isSubmitting}
                    className="px-2.5 py-1 bg-[#00F0FF] text-[#05070A] font-label text-[11px] font-bold rounded-[4px] hover:opacity-90 cursor-pointer shrink-0"
                  >
                    Quick Access
                  </button>
                </div>
              )}

              {error && (
                <div className="p-3 rounded-[6px] bg-[#FF1801]/10 border border-[#FF1801]/50 text-xs font-body text-red-300">
                  {error}
                </div>
              )}

              {successMsg && (
                <div className="p-3 rounded-[6px] bg-[#00FF9C]/10 border border-[#00FF9C]/50 text-xs font-body text-[#00FF9C]">
                  {successMsg}
                </div>
              )}

              {isSignUp && (
                <div className="space-y-1">
                  <label htmlFor="specName" className="block font-label text-[12px] font-semibold text-white">
                    Full name
                  </label>
                  <input
                    id="specName"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Charles Leclerc"
                    required
                    disabled={isSubmitting}
                    className="w-full h-11 px-3 bg-[#05070A] border border-[#2E3746] rounded-[6px] text-sm font-body text-white placeholder-[#94A3B8]/60 focus:outline-none focus:border-[#00F0FF]"
                  />
                </div>
              )}

              <div className="space-y-1">
                <label htmlFor="specEmail" className="block font-label text-[12px] font-semibold text-white">
                  Email address
                </label>
                <input
                  id="specEmail"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="engineer@paddock.app"
                  required
                  disabled={isSubmitting}
                  className="w-full h-11 px-3 bg-[#05070A] border border-[#2E3746] rounded-[6px] text-sm font-body text-white placeholder-[#94A3B8]/60 focus:outline-none focus:border-[#00F0FF]"
                />
              </div>

              {isSignUp && (
                <div className="space-y-1">
                  <label htmlFor="specTeam" className="block font-label text-[12px] font-semibold text-white">
                    Preferred team
                  </label>
                  <select
                    id="specTeam"
                    value={team}
                    onChange={(e) => setTeam(e.target.value)}
                    disabled={isSubmitting}
                    className="w-full h-11 px-3 bg-[#05070A] border border-[#2E3746] rounded-[6px] text-sm font-body text-white focus:outline-none focus:border-[#00F0FF]"
                  >
                    <option value="Scuderia Ferrari / Paddock Telemetry">Scuderia Ferrari</option>
                    <option value="Oracle Red Bull Racing / Paddock Telemetry">Red Bull Racing</option>
                    <option value="Mercedes-AMG PETRONAS / Paddock Telemetry">Mercedes-AMG Petronas</option>
                    <option value="McLaren Formula 1 Team / Paddock Telemetry">McLaren F1 Team</option>
                    <option value="Aston Martin Aramco / Paddock Telemetry">Aston Martin Aramco</option>
                    <option value="Williams Racing / Paddock Telemetry">Williams Racing</option>
                    <option value="BWT Alpine F1 Team / Paddock Telemetry">BWT Alpine</option>
                    <option value="Haas F1 Team / Paddock Telemetry">Haas F1</option>
                    <option value="Racing Bulls / Paddock Telemetry">Racing Bulls</option>
                    <option value="Audi F1 Team / Paddock Telemetry">Audi F1 Team</option>
                    <option value="Cadillac F1 Team / Paddock Telemetry">Cadillac F1 Team</option>
                  </select>
                </div>
              )}

              {mode !== "forgot" && (
                <div className="space-y-1">
                  <label htmlFor="specPass" className="block font-label text-[12px] font-semibold text-white">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      id="specPass"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      required
                      disabled={isSubmitting}
                      className="w-full h-11 px-3 pr-10 bg-[#05070A] border border-[#2E3746] rounded-[6px] text-sm font-body text-white placeholder-[#94A3B8]/60 focus:outline-none focus:border-[#00F0FF]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-white cursor-pointer"
                    >
                      <Icon name={showPassword ? "visibility_off" : "visibility"} size={18} />
                    </button>
                  </div>
                </div>
              )}

              {mode === "signin" && (
                <div className="flex items-center justify-between text-xs pt-0.5">
                  <label className="inline-flex items-center gap-2 text-[#94A3B8] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={remember}
                      onChange={(e) => setRemember(e.target.checked)}
                      className="rounded border-[#2E3746] bg-[#05070A] text-[#FF1801] focus:ring-0"
                    />
                    <span>Remember me</span>
                  </label>
                  <button
                    type="button"
                    onClick={() => switchMode("forgot")}
                    className="text-white hover:text-[#00F0FF] font-label font-semibold transition-colors cursor-pointer"
                  >
                    Forgot password?
                  </button>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-11 bg-[#FF1801] text-white font-label text-xs font-bold uppercase tracking-wider rounded-[6px] hover:opacity-90 transition-opacity disabled:opacity-50 cursor-pointer"
              >
                {isSubmitting
                  ? mode === "signup"
                    ? "Creating Account…"
                    : mode === "forgot"
                    ? "Sending Link…"
                    : "Signing In…"
                  : mode === "signup"
                  ? "Create Account"
                  : mode === "forgot"
                  ? "Send Reset Link"
                  : "Sign In"}
              </button>

              {mode !== "forgot" && (
                <>
                  <div className="flex items-center gap-3 py-1">
                    <span className="h-px flex-1 bg-[#2E3746]" />
                    <span className="font-label text-[10px] font-semibold uppercase tracking-widest text-[#94A3B8]">
                      OR
                    </span>
                    <span className="h-px flex-1 bg-[#2E3746]" />
                  </div>

                  <button
                    type="button"
                    onClick={handleGoogleSignIn}
                    disabled={isSubmitting || isGoogleLoading}
                    className="w-full h-11 bg-[#141923] border border-[#2E3746] hover:border-[#00F0FF] text-white font-label text-xs font-semibold rounded-[6px] flex items-center justify-center gap-2.5 transition-colors cursor-pointer disabled:opacity-50"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.58c2.08-1.92 3.28-4.74 3.28-8.09z" />
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.1H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.9l3.66-2.81z" />
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.1l3.66 2.81c.87-2.6 3.3-4.53 6.16-4.53z" />
                    </svg>
                    <span>
                      {isGoogleLoading ? "Redirecting to Google…" : "Continue with Google"}
                    </span>
                  </button>
                </>
              )}

              <p className="text-center text-xs text-[#94A3B8] pt-1">
                {mode === "signup" ? (
                  <>
                    Already have an account?{" "}
                    <button type="button" onClick={() => switchMode("signin")} className="text-white font-semibold hover:text-[#00F0FF] cursor-pointer">
                      Sign in
                    </button>
                  </>
                ) : (
                  <>
                    New to Paddock?{" "}
                    <button type="button" onClick={() => switchMode("signup")} className="text-white font-semibold hover:text-[#00F0FF] cursor-pointer">
                      Create account
                    </button>
                  </>
                )}
              </p>

              <p className="text-center text-[10px] text-[#94A3B8]/80 pt-1">
                By continuing, you agree to{" "}
                <Link href="/terms" className="text-[#00F0FF] hover:underline">Terms</Link> and{" "}
                <Link href="/privacy" className="text-[#00F0FF] hover:underline">Privacy Policy</Link>.
              </p>
            </form>
          )}
        </div>
      </main>

      {/* Bottom Philosophy Strip (Matches Stitch auth screen) */}
      <footer className="relative z-10 max-w-[1440px] w-full mx-auto px-6 py-5 flex items-center justify-between text-[11px] font-telemetry font-bold uppercase tracking-[0.16em] text-[#94A3B8]">
        <div className="flex items-center gap-2.5">
          <span>Performance</span>
          <span className="text-[#FF1801]">•</span>
          <span>Precision</span>
          <span className="text-[#FF1801]">•</span>
          <span>Intelligence</span>
        </div>
        <Link href="/forgot-password" className="hidden sm:inline text-[#94A3B8] hover:text-white font-label text-[11px] tracking-normal normal-case">
          Need help signing in?
        </Link>
      </footer>
    </div>
  );
}
