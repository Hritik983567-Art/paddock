'use client';

import React from 'react';

interface IconProps extends React.HTMLAttributes<HTMLSpanElement> {
  name: string;
  size?: number;
  filled?: boolean;
}

export function Icon({ name, size = 18, filled = false, className = '', style, ...props }: IconProps) {
  return (
    <span
      className={`material-symbols-outlined select-none shrink-0 ${className}`}
      aria-hidden="true"
      style={{
        fontSize: `${size}px`,
        fontVariationSettings: `'FILL' ${filled ? 1 : 0}, 'wght' 400, 'GRAD' 0, 'opsz' 24`,
        ...style,
      }}
      {...props}
    >
      {name}
    </span>
  );
}
