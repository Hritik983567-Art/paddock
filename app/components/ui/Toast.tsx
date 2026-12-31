'use client';

import React, { createContext, useContext, useState, useCallback, useRef, useEffect } from 'react';
import { Icon } from './Icon';

export type ToastTone = 'success' | 'warning' | 'error' | 'info';

export interface ToastItem {
  id: string;
  tone: ToastTone;
  title: string;
  message?: string;
}

interface ToastContextType {
  showToast: (toast: Omit<ToastItem, 'id'>, durationMs?: number) => void;
  dismissToast: (id: string) => void;
}

const ToastContext = createContext<ToastContextType | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const timersRef = useRef<Map<string, ReturnType<typeof setTimeout>>>(new Map());

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((t) => clearTimeout(t));
      timers.clear();
    };
  }, []);

  const dismissToast = useCallback((id: string) => {
    const t = timersRef.current.get(id);
    if (t) {
      clearTimeout(t);
      timersRef.current.delete(id);
    }
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const showToast = useCallback(
    (toast: Omit<ToastItem, 'id'>, durationMs = 3600) => {
      const id = `pk_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-3), { ...toast, id }]);
      const timer = setTimeout(() => dismissToast(id), durationMs);
      timersRef.current.set(id, timer);
    },
    [dismissToast]
  );

  return (
    <ToastContext.Provider value={{ showToast, dismissToast }}>
      {children}
      <div
        aria-live="polite"
        aria-atomic="false"
        className="fixed bottom-20 md:bottom-5 right-4 z-50 flex flex-col gap-2 w-[min(360px,calc(100vw-2rem))] pointer-events-none"
      >
        {toasts.map((item) => {
          const accent =
            item.tone === 'success'
              ? 'border-[#00FF9C]/70 text-[#00FF9C]'
              : item.tone === 'warning'
              ? 'border-[#FFB800]/70 text-[#FFB800]'
              : item.tone === 'error'
              ? 'border-[#FF1801]/80 text-[#FF1801]'
              : 'border-[#00F0FF]/70 text-[#00F0FF]';
          const icon =
            item.tone === 'success'
              ? 'check_circle'
              : item.tone === 'warning'
              ? 'warning'
              : item.tone === 'error'
              ? 'error'
              : 'info';

          return (
            <div
              key={item.id}
              role="status"
              className={`pointer-events-auto pk-spring-toast bg-[#0C1017]/95 border ${accent} rounded-[6px] px-3.5 py-3 shadow-2xl flex items-start gap-2.5`}
            >
              <Icon name={icon} size={18} className="shrink-0 mt-0.5" />
              <div className="min-w-0 flex-1">
                <p className="font-display text-xs font-bold text-white leading-snug">
                  {item.title}
                </p>
                {item.message && (
                  <p className="font-body text-[11px] text-[#94A3B8] mt-0.5 leading-snug">
                    {item.message}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => dismissToast(item.id)}
                aria-label="Dismiss notification"
                className="text-[#94A3B8] hover:text-white cursor-pointer shrink-0"
              >
                <Icon name="close" size={16} />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    return {
      showToast: () => {},
      dismissToast: () => {},
    };
  }
  return ctx;
}
