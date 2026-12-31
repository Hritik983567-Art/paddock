'use client';

import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  leftIcon,
  rightIcon,
  className = '',
  disabled,
  ...props
}) => {
  const baseStyles =
    'inline-flex items-center justify-center font-label font-semibold rounded-[6px] transition-colors duration-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00F0FF] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer';

  const sizeStyles = {
    sm: 'px-3 py-1.5 text-[12px] gap-1.5 min-h-[34px]',
    md: 'px-4 py-2 text-[12px] gap-2 min-h-[40px]',
    lg: 'px-5 py-2.5 text-[13px] gap-2 min-h-[44px]',
  };

  const variantStyles = {
    primary: 'bg-[#00F0FF] text-[#05070A] hover:opacity-90',
    secondary: 'bg-[#141923] hover:border-[#00F0FF] text-white border border-[#2E3746]',
    outline: 'border border-[#2E3746] hover:border-[#00F0FF] text-white bg-transparent',
    ghost: 'hover:bg-[#141923] text-[#94A3B8] hover:text-white',
    danger: 'bg-[#FF1801] text-[#05070A] hover:opacity-90',
  };

  return (
    <button
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading && (
        <svg className="animate-spin h-4 w-4 text-current" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
      )}
      {!isLoading && leftIcon}
      <span>{children}</span>
      {!isLoading && rightIcon}
    </button>
  );
};
