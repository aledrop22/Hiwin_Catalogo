import React from 'react';

interface HiwinLogoProps {
  className?: string;
  variant?: 'full' | 'badge';
  height?: number;
}

export const HiwinLogo: React.FC<HiwinLogoProps> = ({ 
  className = '', 
  variant = 'full',
  height = 24 
}) => {
  if (variant === 'badge') {
    return (
      <div 
        className={`h-9 px-2.5 rounded-xl bg-white flex items-center justify-center shadow-md shadow-emerald-950/40 shrink-0 border border-slate-200/20 ${className}`}
        title="HIWIN Precision Motion"
      >
        <svg 
          viewBox="0 0 280 64" 
          className="h-5 w-auto" 
          aria-label="HIWIN Logo"
        >
          <g fill="#008037" transform="skewX(-11) translate(12, 0)">
            {/* H */}
            <path d="M 12 10 L 25 10 L 25 28 L 47 28 L 47 10 L 60 10 L 60 54 L 47 54 L 47 37 L 25 37 L 25 54 L 12 54 Z" />
            <path d="M 8 10 L 29 10 L 29 14 L 8 14 Z M 8 50 L 29 50 L 29 54 L 8 54 Z" />
            <path d="M 43 10 L 64 10 L 64 14 L 43 14 Z M 43 50 L 64 50 L 64 54 L 43 54 Z" />

            {/* I */}
            <path d="M 72 10 L 85 10 L 85 54 L 72 54 Z" />
            <path d="M 68 10 L 89 10 L 89 14 L 68 14 Z M 68 50 L 89 50 L 89 54 L 68 54 Z" />

            {/* W */}
            <path d="M 98 10 L 112 10 L 119 39 L 128 10 L 138 10 L 147 39 L 154 10 L 168 10 L 157 54 L 142 54 L 133 26 L 124 54 L 109 54 Z" />
            <path d="M 95 10 L 114 10 L 114 14 L 95 14 Z M 152 10 L 171 10 L 171 14 L 152 14 Z" />

            {/* I */}
            <path d="M 179 10 L 192 10 L 192 54 L 179 54 Z" />
            <path d="M 175 10 L 196 10 L 196 14 L 175 14 Z M 175 50 L 196 50 L 196 54 L 175 54 Z" />

            {/* N */}
            <path d="M 205 10 L 219 10 L 239 41 L 239 10 L 252 10 L 252 54 L 238 54 L 218 23 L 218 54 L 205 54 Z" />
            <path d="M 202 10 L 222 10 L 222 14 L 202 14 Z M 202 50 L 222 50 L 222 54 L 202 54 Z" />
            <path d="M 235 50 L 255 50 L 255 54 L 235 54 Z" />
          </g>
          {/* Registered trademark */}
          <g fill="#008037" transform="translate(262, 44)">
            <circle cx="6" cy="6" r="5.5" stroke="#008037" strokeWidth="1.2" fill="none" />
            <text x="6" y="8.5" fontSize="7" fontWeight="bold" fontFamily="Arial, sans-serif" textAnchor="middle" fill="#008037">R</text>
          </g>
        </svg>
      </div>
    );
  }

  return (
    <svg 
      viewBox="0 0 280 64" 
      height={height}
      className={`w-auto ${className}`} 
      aria-label="HIWIN Precision Motion"
    >
      <g fill="#008037" transform="skewX(-11) translate(12, 0)">
        <path d="M 12 10 L 25 10 L 25 28 L 47 28 L 47 10 L 60 10 L 60 54 L 47 54 L 47 37 L 25 37 L 25 54 L 12 54 Z" />
        <path d="M 8 10 L 29 10 L 29 14 L 8 14 Z M 8 50 L 29 50 L 29 54 L 8 54 Z" />
        <path d="M 43 10 L 64 10 L 64 14 L 43 14 Z M 43 50 L 64 50 L 64 54 L 43 54 Z" />

        <path d="M 72 10 L 85 10 L 85 54 L 72 54 Z" />
        <path d="M 68 10 L 89 10 L 89 14 L 68 14 Z M 68 50 L 89 50 L 89 54 L 68 54 Z" />

        <path d="M 98 10 L 112 10 L 119 39 L 128 10 L 138 10 L 147 39 L 154 10 L 168 10 L 157 54 L 142 54 L 133 26 L 124 54 L 109 54 Z" />
        <path d="M 95 10 L 114 10 L 114 14 L 95 14 Z M 152 10 L 171 10 L 171 14 L 152 14 Z" />

        <path d="M 179 10 L 192 10 L 192 54 L 179 54 Z" />
        <path d="M 175 10 L 196 10 L 196 14 L 175 14 Z M 175 50 L 196 50 L 196 54 L 175 54 Z" />

        <path d="M 205 10 L 219 10 L 239 41 L 239 10 L 252 10 L 252 54 L 238 54 L 218 23 L 218 54 L 205 54 Z" />
        <path d="M 202 10 L 222 10 L 222 14 L 202 14 Z M 202 50 L 222 50 L 222 54 L 202 54 Z" />
        <path d="M 235 50 L 255 50 L 255 54 L 235 54 Z" />
      </g>
      <g fill="#008037" transform="translate(262, 44)">
        <circle cx="6" cy="6" r="5.5" stroke="#008037" strokeWidth="1.2" fill="none" />
        <text x="6" y="8.5" fontSize="7" fontWeight="bold" fontFamily="Arial, sans-serif" textAnchor="middle" fill="#008037">R</text>
      </g>
    </svg>
  );
};
