'use client';

import React from 'react';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'secondary' | 'glass' | 'bordered' | 'interactive';
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

export const Card: React.FC<CardProps> = ({
  children,
  variant = 'default',
  padding = 'md',
  className = '',
  ...props
}) => {
  const baseStyles = 'rounded-[6px] overflow-hidden transition-colors duration-100';

  const paddingStyles = {
    none: 'p-0',
    sm: 'p-3',
    md: 'p-4 sm:p-5',
    lg: 'p-5 sm:p-6',
  };

  const variantStyles = {
    default: 'bg-[#0C1017] border border-[#2E3746] text-white',
    secondary: 'bg-[#141923] border border-[#2E3746] text-white',
    glass: 'bg-[#0C1017]/90 border border-[#2E3746] text-white',
    bordered: 'bg-[#05070A] border border-[#2E3746] text-white',
    interactive: 'bg-[#0C1017] border border-[#2E3746] hover:border-[#00F0FF] cursor-pointer text-white',
  };

  return (
    <div
      className={`${baseStyles} ${paddingStyles[padding]} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};
