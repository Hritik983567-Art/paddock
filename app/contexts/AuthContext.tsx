'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

interface UserState {
  username: string;
  name?: string;
  email?: string;
  role: string;
  team: string;
  picture?: string;
}

interface AuthContextType {
  isAuthenticated: boolean;
  user: UserState | null;
  login: (user?: string, pass?: string, remember?: boolean, isDevBypass?: boolean) => Promise<boolean>;
  register: (name: string, email: string, pass: string, team?: string) => Promise<{ success: boolean; message?: string }>;
  loginWithGoogle: (credential?: string) => Promise<boolean>;
  logout: () => void;
  updateProfile: (updatedData: { name?: string; role?: string; team?: string }) => Promise<void>;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [user, setUser] = useState<UserState | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Check HttpOnly Cookie session via server /api/auth/verify and Supabase session on startup
  useEffect(() => {
    async function checkSession() {
      try {
        const localCustomName = typeof window !== 'undefined' ? localStorage.getItem('paddock_user_display_name') : null;

        // 1. Check HttpOnly Cookie session via server /api/auth/verify first
        const res = await fetch('/api/auth/verify');
        const data = await res.json().catch(() => ({}));
        if (res.ok && data.authenticated && data.user) {
          let userObj = {
            ...data.user,
            name: localCustomName || data.user.name || data.user.username
          };
          // Hydrate real Supabase profile fields when available (never fakes success on 404/503)
          try {
            const profRes = await fetch('/api/profile');
            if (profRes.ok) {
              const profData = await profRes.json().catch(() => ({}));
              if (profData?.success && profData.profile) {
                userObj = {
                  ...userObj,
                  name: localCustomName || profData.profile.full_name || userObj.name,
                  team: profData.profile.preferred_team || userObj.team,
                  role: profData.profile.role || userObj.role,
                };
              }
            }
          } catch {
            // Keep verified JWT claims if profile service is unavailable
          }
          setUser(userObj);
          setIsAuthenticated(true);
          return;
        }

        // 2. Opt-in local pit-wall dev bypass ONLY when explicitly enabled via env var
        const isLocalHost = typeof window !== 'undefined' &&
          (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');
        const devBypassEnabled = process.env.NEXT_PUBLIC_ENABLE_DEV_AUTH_BYPASS === 'true';

        if (isLocalHost && process.env.NODE_ENV === 'development' && devBypassEnabled) {
          try {
            const devRes = await fetch('/api/auth/login', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                username: 'engineer@paddock.racing',
                password: 'paddock2026',
                remember: true,
                isDevBypass: true
              })
            });
            const devData = await devRes.json().catch(() => ({}));
            if (devRes.ok && devData.success && devData.user) {
              setUser({
                ...devData.user,
                name: localCustomName || devData.user.name || 'Telemetry Engineer'
              });
              setIsAuthenticated(true);
              return;
            }
          } catch {
            // fall through to Supabase check
          }
        }

        // 3. Fall back to Supabase session with 1200ms timeout to prevent hanging on offline/unreachable network
        const sbTimeout = new Promise<{ data: { session: null } }>((resolve) =>
          setTimeout(() => resolve({ data: { session: null } }), 1200)
        );
        const { data: sbData } = await Promise.race([
          supabase.auth.getSession().catch(() => ({ data: { session: null } })),
          sbTimeout
        ]);

        if (sbData?.session?.user && (sbData.session.user.email_confirmed_at || sbData.session.user.app_metadata?.provider !== 'email')) {
          const u = sbData.session.user;
          const email = u.email || '';
          const name = localCustomName || u.user_metadata?.full_name || u.user_metadata?.name || email.split('@')[0];
          setUser({
            username: email,
            name: name,
            email: email,
            role: 'Paddock Verified Engineer',
            team: 'Scuderia Ferrari / Paddock Telemetry',
            picture: u.user_metadata?.avatar_url || u.user_metadata?.picture
          });
          setIsAuthenticated(true);
        } else {
          setUser(null);
          setIsAuthenticated(false);
        }
      } catch {
        setIsAuthenticated(false);
      } finally {
        setIsLoading(false);
      }
    }

    checkSession();

    // Real-time listener for Supabase Auth state changes
    const { data: authListener } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (event === 'SIGNED_OUT') {
        // Only set unauthenticated if server token is also invalid
        try {
          const res = await fetch('/api/auth/verify');
          const data = await res.json().catch(() => ({}));
          if (!data.authenticated) {
            setUser(null);
            setIsAuthenticated(false);
          }
        } catch {
          setUser(null);
          setIsAuthenticated(false);
        }
      } else if (session?.user && (session.user.email_confirmed_at || session.user.app_metadata?.provider !== 'email')) {
        const localCustomName = typeof window !== 'undefined' ? localStorage.getItem('paddock_user_display_name') : null;
        const u = session.user;
        const email = u.email || '';
        const name = localCustomName || u.user_metadata?.full_name || u.user_metadata?.name || email.split('@')[0];
        setUser({
          username: email,
          name: name,
          email: email,
          role: 'Paddock Verified Engineer',
          team: 'Scuderia Ferrari / Paddock Telemetry',
          picture: u.user_metadata?.avatar_url || u.user_metadata?.picture
        });
        setIsAuthenticated(true);
      }
    });

    return () => {
      authListener?.subscription.unsubscribe();
    };
  }, []);

  const login = async (usernameInput: string = '', passwordInput: string = '', remember?: boolean, isDevBypass?: boolean): Promise<boolean> => {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: usernameInput,
          password: passwordInput,
          remember,
          isDevBypass: Boolean(isDevBypass)
        })
      });

      const data = await res.json();
      if (res.ok && data.success && data.user) {
        const localCustomName = typeof window !== 'undefined' ? localStorage.getItem('paddock_user_display_name') : null;
        setUser({
          ...data.user,
          name: localCustomName || data.user.name || data.user.username
        });
        setIsAuthenticated(true);
        return true;
      }
      return false;
    } catch {
      return false;
    }
  };

  const register = async (name: string, email: string, passwordInput: string, team?: string): Promise<{ success: boolean; message?: string }> => {
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password: passwordInput, team })
      });

      const data = await res.json();
      if (res.ok && data.success && data.user) {
        if (typeof window !== 'undefined' && name) {
          localStorage.setItem('paddock_user_display_name', name);
        }
        setUser({
          ...data.user,
          name: name || data.user.name
        });
        setIsAuthenticated(true);
        return { success: true, message: data.message };
      }
      return { success: false, message: data.message || 'Registration failed.' };
    } catch {
      return { success: false, message: 'Server connection error during registration.' };
    }
  };

  const loginWithGoogle = async (credential?: string): Promise<boolean> => {
    try {
      const res = await fetch('/api/auth/google', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ credential })
      });

      const data = await res.json();
      if (res.ok && data.success && data.user) {
        const localCustomName = typeof window !== 'undefined' ? localStorage.getItem('paddock_user_display_name') : null;
        setUser({
          ...data.user,
          name: localCustomName || data.user.name || data.user.username
        });
        setIsAuthenticated(true);
        return true;
      }
      return false;
    } catch {
      return false;
    }
  };

  const updateProfile = async (updatedData: { name?: string; role?: string; team?: string }): Promise<void> => {
    if (updatedData.name !== undefined && typeof window !== 'undefined') {
      localStorage.setItem('paddock_user_display_name', updatedData.name);
    }

    try {
      const metaPatch: Record<string, string> = {};
      if (updatedData.name) {
        metaPatch.full_name = updatedData.name;
        metaPatch.name = updatedData.name;
      }
      if (updatedData.team) {
        metaPatch.team = updatedData.team;
      }
      if (Object.keys(metaPatch).length > 0) {
        await supabase.auth.updateUser({ data: metaPatch });
      }
      const { data: sessionRes } = await supabase.auth.getSession();
      const uid = sessionRes?.session?.user?.id;
      if (uid) {
        const profilePatch: Record<string, string> = {};
        if (updatedData.name) profilePatch.full_name = updatedData.name;
        if (updatedData.team) profilePatch.preferred_team = updatedData.team;
        if (Object.keys(profilePatch).length > 0) {
          await supabase.from('profiles').update(profilePatch).eq('id', uid);
        }
      } else {
        // Cookie-only JWT session: persist via server-side authenticated PATCH /api/profile
        const apiPatch: Record<string, string> = {};
        if (updatedData.name) apiPatch.full_name = updatedData.name;
        if (updatedData.team) apiPatch.preferred_team = updatedData.team;
        if (Object.keys(apiPatch).length > 0) {
          await fetch('/api/profile', {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(apiPatch),
          }).catch(() => null);
        }
      }
    } catch {
      // ignore offline / local session fallback errors
    }

    setUser(prev => {
      if (!prev) return null;
      return {
        ...prev,
        ...updatedData
      };
    });

    if (typeof window !== 'undefined') {
      window.dispatchEvent(new Event('paddock_profile_updated'));
    }
  };

  const logout = async () => {
    try {
      // 1. Sign out of Supabase Auth to invalidate session and clear local storage auth tokens
      await supabase.auth.signOut({ scope: 'global' });
    } catch {
      // ignore
    }

    try {
      // 2. Clear server HttpOnly cookie
      await fetch('/api/auth/logout', { method: 'POST' });
    } catch {
      // ignore
    }

    // 3. Clear ONLY authentication/session keys — preserve user bookmarks, activity, avatar & local picks
    if (typeof window !== 'undefined') {
      try {
        const keysToRemove: string[] = [];
        for (let i = 0; i < localStorage.length; i++) {
          const k = localStorage.key(i);
          if (!k) continue;
          if (
            k.startsWith('sb-') ||
            k.startsWith('supabase.') ||
            k.startsWith('paddock_auth') ||
            k === 'paddock_token' ||
            k === 'paddock_session'
          ) {
            keysToRemove.push(k);
          }
        }
        keysToRemove.forEach((k) => localStorage.removeItem(k));
        sessionStorage.clear();
      } catch {
        // ignore
      }
    }

    setUser(null);
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, register, loginWithGoogle, logout, updateProfile, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
