import React from 'react';
import { Sparkles, Info } from 'lucide-react';

export default function ConceptBadge({ 
  text = "CONCEPT CATEGORIES — AVAILABILITY COMING SOON", 
  variant = "pill",
  className = "" 
}) {
  if (variant === "banner") {
    return (
      <div 
        className={`concept-banner ${className}`}
        style={{
          background: 'linear-gradient(90deg, rgba(0, 213, 245, 0.12) 0%, rgba(6, 21, 45, 0.8) 50%, rgba(0, 213, 245, 0.12) 100%)',
          borderTop: '1px solid rgba(0, 213, 245, 0.3)',
          borderBottom: '1px solid rgba(0, 213, 245, 0.3)',
          padding: '12px 20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '12px',
          textAlign: 'center'
        }}
      >
        <span 
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '24px',
            height: '24px',
            borderRadius: '50%',
            background: 'rgba(0, 213, 245, 0.2)',
            color: '#00d5f5'
          }}
        >
          <Sparkles size={14} />
        </span>
        <span 
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '0.85rem',
            fontWeight: 700,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: '#00d5f5'
          }}
        >
          {text}
        </span>
      </div>
    );
  }

  return (
    <span 
      className={`pill-badge ${className}`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        padding: '5px 12px',
        fontSize: '0.72rem',
        fontWeight: 700,
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        borderRadius: '9999px',
        background: 'rgba(0, 213, 245, 0.1)',
        color: '#00d5f5',
        border: '1px solid rgba(0, 213, 245, 0.3)'
      }}
    >
      <span className="pill-dot" />
      {text}
    </span>
  );
}
