import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, Mail, MapPin, Sparkles, Heart } from 'lucide-react';
import SocialLinks, { INSTAGRAM_URL, FACEBOOK_URL } from './SocialLinks';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer
      style={{
        backgroundColor: '#030d1c',
        borderTop: '1px solid rgba(0, 213, 245, 0.2)',
        position: 'relative',
        zIndex: 1,
        paddingTop: '80px',
        paddingBottom: '40px'
      }}
    >
      {/* Decorative Cyan Light Line */}
      <div 
        style={{
          position: 'absolute',
          top: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: '40%',
          height: '2px',
          background: 'linear-gradient(90deg, transparent, #00d5f5, transparent)',
          boxShadow: '0 0 15px #00d5f5'
        }}
      />

      <div className="container">
        {/* Top Footer Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '48px',
            marginBottom: '64px'
          }}
        >
          {/* Brand Info */}
          <div style={{ maxWidth: '360px' }}>
            <Link to="/" style={{ display: 'inline-block', marginBottom: '20px' }} aria-label="Borrowed Life Home">
              <img
                src="/assets/logo.png"
                alt="Borrowed Life"
                style={{ height: '42px', width: 'auto', objectFit: 'contain' }}
                onError={(e) => {
                  e.target.style.display = 'none';
                  const fb = document.getElementById('footer-logo-fallback');
                  if (fb) fb.style.display = 'flex';
                }}
              />
              <div 
                id="footer-logo-fallback" 
                style={{ 
                  display: 'none', 
                  alignItems: 'center', 
                  gap: '6px',
                  fontFamily: 'var(--font-display)',
                  fontWeight: 800,
                  fontSize: '1.3rem',
                  letterSpacing: '-0.02em',
                  color: '#ffffff'
                }}
              >
                BORROWED<span style={{ color: '#00d5f5' }}>LIFE</span>
              </div>
            </Link>

            <p style={{ fontSize: '0.95rem', color: '#94a3b8', lineHeight: 1.6, marginBottom: '20px' }}>
              <strong style={{ color: '#ffffff', display: 'block', marginBottom: '4px' }}>Own less. Experience more.</strong>
              A student-first platform and community in Bengaluru helping college students access creator gear, tech, gaming consoles, trekking equipment, and essentials without owning everything.
            </p>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#00d5f5', fontSize: '0.85rem', fontWeight: 600 }}>
              <MapPin size={16} />
              <span>Bengaluru, Karnataka, India</span>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '0.9rem',
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: '#ffffff',
                marginBottom: '20px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#00d5f5' }} />
              EXPLORE PAGES
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                { name: 'Home', path: '/' },
                { name: 'About Concept', path: '/about' },
                { name: 'Explore Categories', path: '/explore' },
                { name: 'How It Works & FAQ', path: '/how-it-works' },
                { name: 'Suggest an Item / Contact', path: '/contact' }
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    style={{
                      color: '#94a3b8',
                      fontSize: '0.9rem',
                      transition: 'color 0.2s ease',
                      display: 'inline-block'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.color = '#00d5f5';
                      e.target.style.paddingLeft = '4px';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.color = '#94a3b8';
                      e.target.style.paddingLeft = '0';
                    }}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Concept Categories */}
          <div>
            <h4
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '0.9rem',
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: '#ffffff',
                marginBottom: '20px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#00d5f5' }} />
              CONCEPT CATEGORIES
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                { name: 'Creator Gear & 4K Cameras', category: 'creator' },
                { name: 'Tech, PS5 & Headphones', category: 'tech' },
                { name: 'Trekking & Outdoor Gear', category: 'outdoors' },
                { name: 'Campus Sports & Recreation', category: 'sports' },
                { name: 'Study Essentials & Reference', category: 'study' }
              ].map((cat) => (
                <li key={cat.category}>
                  <Link
                    to={`/explore?category=${cat.category}`}
                    style={{
                      color: '#94a3b8',
                      fontSize: '0.9rem',
                      transition: 'color 0.2s ease',
                      display: 'inline-block'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.color = '#00d5f5';
                      e.target.style.paddingLeft = '4px';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.color = '#94a3b8';
                      e.target.style.paddingLeft = '0';
                    }}
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect & Social Media */}
          <div>
            <h4
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '0.9rem',
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: '#ffffff',
                marginBottom: '20px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#00d5f5' }} />
              CAMPUS COMMUNITY
            </h4>
            <p style={{ fontSize: '0.88rem', color: '#94a3b8', marginBottom: '18px', lineHeight: 1.5 }}>
              Follow our journey, vote on what you want to borrow, and become part of our student sharing network.
            </p>

            <div style={{ marginBottom: '24px' }}>
              <SocialLinks variant="pill" showLabels={true} />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#94a3b8', fontSize: '0.85rem' }}>
              <Mail size={16} color="#00d5f5" />
              <a 
                href="mailto:borrowedlife.blr@gmail.com" 
                style={{ color: '#00d5f5', textDecoration: 'underline' }}
              >
                borrowedlife.blr@gmail.com
              </a>
            </div>
          </div>
        </div>

        {/* Academic / Project Transparency Disclaimer Banner */}
        <div
          style={{
            background: 'rgba(0, 213, 245, 0.05)',
            border: '1px solid rgba(0, 213, 245, 0.2)',
            borderRadius: 'var(--radius-md)',
            padding: '20px 24px',
            marginBottom: '40px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Sparkles size={18} color="#00d5f5" />
            <span style={{ fontFamily: 'var(--font-heading)', fontSize: '0.85rem', fontWeight: 700, color: '#00d5f5', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
              Digital Marketing College Assignment Concept
            </span>
          </div>
          <p style={{ fontSize: '0.82rem', color: '#94a3b8', lineHeight: 1.6 }}>
            Borrowed Life is currently being developed as an academic concept and digital marketing project for Bengaluru college campuses. We do not maintain an active commercial inventory, active bookings, real-time availability, or verified pricing at this stage. All listed items represent concept categories for student demand testing.
          </p>
        </div>

        {/* Bottom Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '20px',
            paddingTop: '28px',
            borderTop: '1px solid rgba(255, 255, 255, 0.06)'
          }}
        >
          <div style={{ fontSize: '0.85rem', color: '#64748b' }}>
            © {new Date().getFullYear()} Borrowed Life. "Own less. Experience more." Built for students in Bengaluru.
          </div>

          {/* Back to top button */}
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '8px 16px',
              borderRadius: '9999px',
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              color: '#ffffff',
              fontSize: '0.8rem',
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#00d5f5';
              e.currentTarget.style.color = '#00d5f5';
              e.currentTarget.style.boxShadow = '0 0 15px rgba(0, 213, 245, 0.3)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
              e.currentTarget.style.color = '#ffffff';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            <span>BACK TO TOP</span>
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
