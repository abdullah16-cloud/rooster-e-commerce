import React from 'react';

export default function RoosterLogo({ compact = false }) {
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '11px' }}>
      {/* Original Roosters Emblem SVG */}
      <svg
        width={compact ? 38 : 44}
        height={compact ? 38 : 44}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Roosters emblem"
      >
        <rect x="2" y="2" width="60" height="60" rx="16" fill="#C71920" />
        <rect x="5" y="5" width="54" height="54" rx="13" stroke="#F5A623" strokeWidth="2" strokeOpacity="0.85" />
        {/* Stylized Rooster Comb & Crest */}
        <path
          d="M20 22C19 15 24 11 29 14C31 10 37 10 39 15C43 13 47 16 45 21C41 21 37 22 34 25C29 22 24 22 20 22Z"
          fill="#F5A623"
        />
        {/* Rooster Head & Neck Silhouette */}
        <path
          d="M22 25C22 21.5 26 20 31 20C38 20 43 24 44 30L51 32.5L44 36.5C43.5 41 41 44.5 38 47.5C41 49.5 44 51 45 53H21C22.5 47 22.5 41 20 35C18.5 31 19.5 27.5 22 25Z"
          fill="#FFFFFF"
        />
        {/* Wattle Accent */}
        <path d="M40 37C43 37.5 44.5 41 42 44C39.5 44 38.5 40.5 40 37Z" fill="#F5A623" />
        {/* Bold Eye */}
        <circle cx="35.5" cy="29" r="2.6" fill="#171717" />
        <circle cx="36.4" cy="28.2" r="0.9" fill="#FFFFFF" />
      </svg>

      <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
        <span
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: compact ? '1.45rem' : '1.75rem',
            fontWeight: 900,
            letterSpacing: '0.05em',
            color: '#FFFFFF',
          }}
        >
          ROOSTERS
        </span>
        <span
          style={{
            fontSize: '0.68rem',
            fontWeight: 700,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: '#F5A623',
            marginTop: '2px',
          }}
        >
          Savory Goodness!
        </span>
      </div>
    </div>
  );
}
