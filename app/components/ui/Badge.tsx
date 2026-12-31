'use client';

import React from 'react';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'red' | 'cyan' | 'emerald' | 'amber' | 'blue' | 'zinc' | 'purple';
  size?: 'sm' | 'md';
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'zinc',
  size = 'md',
  className = '',
  ...props
}) => {
  const baseStyles = 'inline-flex items-center font-telemetry font-semibold uppercase tracking-[0.04em] rounded-[4px] tabular-nums';

  const sizeStyles = {
    sm: 'px-2 py-0.5 text-[10px] leading-tight',
    md: 'px-2.5 py-1 text-[11px] leading-tight',
  };

  const variantStyles = {
    red: 'bg-[#FF1801] text-[#05070A]',
    cyan: 'bg-[#141923] text-[#00F0FF] border border-[#2E3746]',
    emerald: 'bg-[#141923] text-[#00FF9C] border border-[#2E3746]',
    amber: 'bg-[#141923] text-[#FFB800] border border-[#2E3746]',
    blue: 'bg-[#141923] text-[#0090FF] border border-[#2E3746]',
    zinc: 'bg-[#141923] text-[#94A3B8] border border-[#2E3746]',
    purple: 'bg-[#141923] text-[#C840FF] border border-[#2E3746]',
  };

  return (
    <span
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
};
