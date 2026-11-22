import React from 'react';

export const INSTAGRAM_URL = 'https://www.instagram.com/borrowedlife.in/';
export const FACEBOOK_URL = 'https://www.facebook.com/profile.php?id=61596752073892';

export default function SocialLinks({ variant = 'default', showLabels = false, className = '' }) {
  const isPill = variant === 'pill';
  const isMinimal = variant === 'minimal';

  return (
    <div className={`social-links-group ${className}`} style={{ display: 'flex', alignItems: 'center', gap: isPill ? '12px' : '10px' }}>
      {/* Instagram */}
      <a
        href={INSTAGRAM_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Follow Borrowed Life on Instagram (@borrowedlife.in)"
        className={`social-link-btn ${isPill ? 'social-pill' : 'social-icon'}`}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          color: '#ffffff',
          textDecoration: 'none',
          transition: 'all 0.2s ease',
          ...(isPill ? {
            padding: '8px 18px',
            borderRadius: '9999px',
            background: 'rgba(0, 213, 245, 0.08)',
            border: '1px solid rgba(0, 213, 245, 0.25)',
            fontSize: '0.85rem',
            fontWeight: 600
          } : isMinimal ? {
            padding: '6px',
            color: '#94a3b8'
          } : {
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            justifyContent: 'center'
          })
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = '#00d5f5';
          e.currentTarget.style.color = '#00d5f5';
          e.currentTarget.style.boxShadow = '0 0 15px rgba(0, 213, 245, 0.3)';
          e.currentTarget.style.transform = 'translateY(-2px)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = isPill ? 'rgba(0, 213, 245, 0.25)' : isMinimal ? 'transparent' : 'rgba(255, 255, 255, 0.1)';
          e.currentTarget.style.color = isMinimal ? '#94a3b8' : '#ffffff';
          e.currentTarget.style.boxShadow = 'none';
          e.currentTarget.style.transform = 'translateY(0)';
        }}
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect>
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line>
        </svg>
        {(showLabels || isPill) && <span>Instagram</span>}
      </a>

      {/* Facebook */}
      <a
        href={FACEBOOK_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Visit Borrowed Life on Facebook"
        className={`social-link-btn ${isPill ? 'social-pill' : 'social-icon'}`}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          color: '#ffffff',
          textDecoration: 'none',
          transition: 'all 0.2s ease',
          ...(isPill ? {
            padding: '8px 18px',
            borderRadius: '9999px',
            background: 'rgba(0, 213, 245, 0.08)',
            border: '1px solid rgba(0, 213, 245, 0.25)',
            fontSize: '0.85rem',
            fontWeight: 600
          } : isMinimal ? {
            padding: '6px',
            color: '#94a3b8'
          } : {
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            justifyContent: 'center'
          })
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = '#00d5f5';
          e.currentTarget.style.color = '#00d5f5';
          e.currentTarget.style.boxShadow = '0 0 15px rgba(0, 213, 245, 0.3)';
          e.currentTarget.style.transform = 'translateY(-2px)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = isPill ? 'rgba(0, 213, 245, 0.25)' : isMinimal ? 'transparent' : 'rgba(255, 255, 255, 0.1)';
          e.currentTarget.style.color = isMinimal ? '#94a3b8' : '#ffffff';
          e.currentTarget.style.boxShadow = 'none';
          e.currentTarget.style.transform = 'translateY(0)';
        }}
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
        </svg>
        {(showLabels || isPill) && <span>Facebook</span>}
      </a>
    </div>
  );
}
