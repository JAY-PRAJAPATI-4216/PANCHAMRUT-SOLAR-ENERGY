import React from 'react';

interface BrandLogoProps {
  className?: string;
}

export default function BrandLogo({ className = "h-10 w-10" }: BrandLogoProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="10" fill="#0B1E33" />
      <circle cx="20" cy="14" r="5" fill="#0284C7" />
      <path
        d="M20 5V7M20 21V23M11 14H13M27 14H29M13.6 7.6L15 9M25 19L26.4 20.4M26.4 7.6L25 9M15 19L13.6 20.4"
        stroke="#38BDF8"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M8 29L12 24H28L32 29H8Z"
        fill="#0284C7"
        fillOpacity="0.25"
        stroke="#38BDF8"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M15 24L13.5 29M25 24L26.5 29M10.5 26.5H29.5"
        stroke="#38BDF8"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
}
