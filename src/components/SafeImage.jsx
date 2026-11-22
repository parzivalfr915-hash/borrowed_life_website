import React, { useState } from 'react';
import { Camera, Gamepad2, Headphones, Mountain, Trophy, BookOpen, Sparkles, Image as ImageIcon } from 'lucide-react';

// Category-themed reliable backup images (pre-verified 200 OK)
const CATEGORY_BACKUPS = {
  creator: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80',
  tech: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=800&q=80',
  outdoors: 'https://images.unsplash.com/photo-1510312305653-8ed496efae75?auto=format&fit=crop&w=800&q=80',
  sports: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=800&q=80',
  study: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=800&q=80',
  campus: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=80',
  default: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80'
};

const CATEGORY_ICONS = {
  creator: Camera,
  tech: Gamepad2,
  outdoors: Mountain,
  sports: Trophy,
  study: BookOpen,
  campus: Sparkles,
  default: ImageIcon
};

export default function SafeImage({
  src,
  alt = 'Borrowed Life gear',
  category = 'default',
  fallbackSrc,
  style = {},
  className = '',
  loading = 'lazy',
  ...props
}) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [stage, setStage] = useState('initial'); // 'initial' -> 'backup' -> 'svgPlaceholder'

  const handleImageError = () => {
    if (stage === 'initial') {
      // Step 1: try user-provided fallbackSrc or category backup
      const backup = fallbackSrc || CATEGORY_BACKUPS[category] || CATEGORY_BACKUPS.default;
      if (backup && backup !== currentSrc) {
        setStage('backup');
        setCurrentSrc(backup);
        return;
      }
    }
    // Step 2: if backup fails or was already tried, render the styled in-engine placeholder
    setStage('svgPlaceholder');
  };

  // If even network fails completely, render a self-contained brand placeholder card
  if (stage === 'svgPlaceholder') {
    const Icon = CATEGORY_ICONS[category] || CATEGORY_ICONS.default;

    return (
      <div
        className={`safe-image-placeholder ${className}`}
        style={{
          width: '100%',
          height: '100%',
          minHeight: '180px',
          backgroundColor: '#0a1d3b',
          backgroundImage:
            'radial-gradient(circle at 50% 50%, rgba(0, 213, 245, 0.15) 0%, rgba(6, 21, 45, 0.95) 80%), linear-gradient(rgba(0, 213, 245, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 213, 245, 0.05) 1px, transparent 1px)',
          backgroundSize: '100% 100%, 24px 24px, 24px 24px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '12px',
          padding: '24px',
          border: '1px solid rgba(0, 213, 245, 0.3)',
          borderRadius: style.borderRadius || 'var(--radius-md)',
          boxShadow: 'inset 0 0 30px rgba(0, 213, 245, 0.1)',
          position: 'relative',
          overflow: 'hidden',
          ...style
        }}
        role="img"
        aria-label={alt}
      >
        <div
          style={{
            width: '52px',
            height: '52px',
            borderRadius: '50%',
            background: 'rgba(0, 213, 245, 0.15)',
            border: '1px solid rgba(0, 213, 245, 0.4)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#00d5f5',
            boxShadow: '0 0 20px rgba(0, 213, 245, 0.3)'
          }}
        >
          <Icon size={26} />
        </div>

        <div style={{ textAlign: 'center' }}>
          <div
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '0.78rem',
              fontWeight: 800,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: '#00d5f5',
              marginBottom: '4px'
            }}
          >
            BORROWED LIFE
          </div>
          <div
            style={{
              fontSize: '0.82rem',
              color: '#cbd5e1',
              fontWeight: 600,
              maxWidth: '220px',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap'
            }}
          >
            {alt}
          </div>
        </div>

        <span
          style={{
            position: 'absolute',
            bottom: '10px',
            fontSize: '0.65rem',
            fontFamily: 'var(--font-mono)',
            color: '#64748b',
            letterSpacing: '0.06em',
            textTransform: 'uppercase'
          }}
        >
          CONCEPT PILOT ASSET
        </span>
      </div>
    );
  }

  return (
    <img
      src={currentSrc}
      alt={alt}
      loading={loading}
      onError={handleImageError}
      className={className}
      style={{
        ...style
      }}
      {...props}
    />
  );
}
