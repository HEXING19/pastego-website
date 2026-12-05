import React from 'react';

interface PasteGoLogoProps {
  size?: number;
  withProCrown?: boolean;
  className?: string;
}

export const PasteGoLogo: React.FC<PasteGoLogoProps> = ({
  size = 28,
  withProCrown = false,
  className = '',
}) => {
  const uid = React.useId().replace(/:/g, '');
  const bgId = `${uid}-bg`;
  const sheenId = `${uid}-sheen`;
  const cardId = `${uid}-card`;

  return (
    <span
      className={`pg-logo-wrap ${className}`}
      style={{ width: size, height: size, display: 'inline-flex', position: 'relative', flexShrink: 0 }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={bgId} x1="10" y1="4" x2="54" y2="60" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#528BFF" />
            <stop offset="100%" stopColor="#2A5BDB" />
          </linearGradient>
          <radialGradient
            id={sheenId}
            cx="0"
            cy="0"
            r="1"
            gradientUnits="userSpaceOnUse"
            gradientTransform="translate(26 10) rotate(68) scale(40 52)"
          >
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.34" />
            <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={cardId} x1="32" y1="21" x2="32" y2="53" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#DDE8FF" />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="60" height="60" rx="15" fill={`url(#${bgId})`} />
        <rect x="2" y="2" width="60" height="60" rx="15" fill={`url(#${sheenId})`} />
        <rect
          x="2.75"
          y="2.75"
          width="58.5"
          height="58.5"
          rx="14.25"
          stroke="#FFFFFF"
          strokeOpacity="0.24"
          strokeWidth="1.5"
        />
        <rect x="21" y="11.5" width="22" height="14" rx="5" fill="#FFFFFF" fillOpacity="0.20" />
        <rect x="16.5" y="16" width="31" height="20" rx="6.5" fill="#FFFFFF" fillOpacity="0.38" />
        <rect x="12.5" y="24" width="39" height="30.5" rx="9" fill="#04154D" fillOpacity="0.24" />
        <rect x="12" y="21.5" width="40" height="31" rx="8.5" fill={`url(#${cardId})`} />
        <rect
          x="12.6"
          y="22.1"
          width="38.8"
          height="29.8"
          rx="7.9"
          stroke="#FFFFFF"
          strokeOpacity="0.85"
          strokeWidth="1.2"
        />
        <rect x="19" y="29.5" width="25.5" height="3.8" rx="1.9" fill="#2A5BDB" fillOpacity="0.78" />
        <rect x="19" y="36.5" width="14" height="3.8" rx="1.9" fill="#2A5BDB" fillOpacity="0.38" />
        <rect
          x="35.5"
          y="36.5"
          width="13"
          height="13"
          rx="3.8"
          fill="#528BFF"
          fillOpacity="0.14"
          stroke="#2A5BDB"
          strokeOpacity="0.18"
          strokeWidth="0.9"
        />
        <path
          d="M39.6 46.6V39.4H42.4C43.8 39.4 44.65 40.25 44.65 41.45C44.65 42.65 43.8 43.5 42.4 43.5H39.6"
          stroke="#2A5BDB"
          strokeWidth="1.95"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {withProCrown && (
        <span
          style={{
            position: 'absolute',
            top: -5,
            right: -5,
            width: Math.max(16, Math.round(size * 0.42)),
            height: Math.max(16, Math.round(size * 0.42)),
            borderRadius: '9999px',
            background: '#1C202B',
            border: '1px solid rgba(251, 191, 36, 0.55)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 12px rgba(0,0,0,0.45)',
          }}
        >
          <svg
            width={Math.max(10, Math.round(size * 0.25))}
            height={Math.max(10, Math.round(size * 0.25))}
            viewBox="0 0 24 24"
            fill="#FBBF24"
          >
            <path d="M5 17h14l1-9-4.5 3.5L12 5 8.5 11.5 4 8l1 9Zm0 2a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-1H5v1Z" />
          </svg>
        </span>
      )}
    </span>
  );
};
