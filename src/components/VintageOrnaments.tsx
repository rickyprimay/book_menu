import React from 'react';

export const CafeCrestSvg: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <circle cx="60" cy="60" r="54" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.65" />
    <circle
      cx="60"
      cy="60"
      r="48"
      stroke="currentColor"
      strokeWidth="0.9"
      strokeDasharray="3 3"
      strokeOpacity="0.55"
    />
    {/* Botanical leaves left & right */}
    <path
      d="M25 68c-4-11 0-22 8-29-1 9 2 18 7 24-5 3-10 5-15 5Z"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeOpacity="0.75"
    />
    <path
      d="M95 68c4-11 0-22-8-29 1 9-2 18-7 24 5 3 10 5 15 5Z"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeOpacity="0.75"
    />
    {/* Steam curls */}
    <path
      d="M51 39c-2-4 2-7 0-11M60 37c-2-5 2-8 0-12M69 39c-2-4 2-7 0-11"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
    />
    {/* Vintage Espresso Cup & Saucer */}
    <path
      d="M42 46h36v14c0 10-8 17-18 17s-18-7-18-17V46Z"
      stroke="currentColor"
      strokeWidth="1.6"
      fill="currentColor"
      fillOpacity="0.08"
    />
    <path
      d="M78 49h5.5a5.5 5.5 0 0 1 0 11H78"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <path
      d="M34 81c8 4 44 4 52 0"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    {/* Coffee bean emblem below */}
    <ellipse
      cx="60"
      cy="94"
      rx="5.5"
      ry="3.8"
      transform="rotate(-18 60 94)"
      stroke="currentColor"
      strokeWidth="1.2"
    />
    <path
      d="M56 95.5c2.2-1.2 5.4-1.8 8-3"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
    />
  </svg>
);

export const CoffeeBranchOrnament: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 220 26"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path d="M12 13h72M136 13h72" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.45" />
    {/* Left & right leaves */}
    <path
      d="M90 13c4-6 11-8 16-4-4 5-10 7-16 4ZM130 13c-4-6-11-8-16-4 4 5 10 7 16 4Z"
      stroke="currentColor"
      strokeWidth="1.1"
      fill="currentColor"
      fillOpacity="0.12"
    />
    {/* Center coffee bean */}
    <ellipse
      cx="110"
      cy="13"
      rx="6"
      ry="4.2"
      transform="rotate(-22 110 13)"
      stroke="currentColor"
      strokeWidth="1.2"
    />
    <path
      d="M105.5 14.5c2.5-1.4 6-1.9 9-3.2"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
    />
  </svg>
);

export const PageFooterFlourish: React.FC<{ pageNum: string }> = ({ pageNum }) => (
  <div className="page-number-ornament" aria-hidden="true">
    <svg viewBox="0 0 120 14" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M6 7h34M80 7h34" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.4" />
      <path
        d="M44 7l3-3 3 3-3 3-3-3ZM70 7l3-3 3 3-3 3-3-3Z"
        fill="currentColor"
        fillOpacity="0.45"
      />
    </svg>
    <span>{pageNum}</span>
  </div>
);
