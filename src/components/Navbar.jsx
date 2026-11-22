import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight, Sparkles } from 'lucide-react';
import SocialLinks from './SocialLinks';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on page transition
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: 'HOME', path: '/' },
    { name: 'ABOUT', path: '/about' },
    { name: 'EXPLORE', path: '/explore' },
    { name: 'HOW IT WORKS', path: '/how-it-works' },
    { name: 'CONTACT', path: '/contact' }
  ];

  return (
    <>
      <header
        className={`site-header ${isScrolled ? 'site-header-scrolled' : ''}`}
        style={{
          position: 'sticky',
          top: 0,
          left: 0,
          width: '100%',
          zIndex: 100,
          transition: 'all 0.3s ease',
          backgroundColor: isScrolled ? 'rgba(6, 21, 45, 0.92)' : 'transparent',
          backdropFilter: isScrolled ? 'blur(16px)' : 'none',
          WebkitBackdropFilter: isScrolled ? 'blur(16px)' : 'none',
          borderBottom: isScrolled ? '1px solid rgba(0, 213, 245, 0.15)' : '1px solid transparent',
          height: 'var(--header-height, 80px)',
          display: 'flex',
          alignItems: 'center'
        }}
      >
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
          
          {/* Logo on the Left */}
          <Link 
            to="/" 
            aria-label="Borrowed Life Home"
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '12px',
              textDecoration: 'none'
            }}
          >
            <img
              src="/assets/logo.png"
              alt="Borrowed Life Logo"
              style={{
                height: '40px',
                width: 'auto',
                maxWidth: '180px',
                objectFit: 'contain'
              }}
              onError={(e) => {
                // Fallback wordmark if image fails
                e.target.style.display = 'none';
                const fallback = document.getElementById('logo-fallback');
                if (fallback) fallback.style.display = 'flex';
              }}
            />
            <div 
              id="logo-fallback" 
              style={{ 
                display: 'none', 
                alignItems: 'center', 
                gap: '6px',
                fontFamily: 'var(--font-display)',
                fontWeight: 800,
                fontSize: '1.25rem',
                letterSpacing: '-0.02em',
                color: '#ffffff'
              }}
            >
              BORROWED<span style={{ color: '#00d5f5' }}>LIFE</span>
            </div>
          </Link>

          {/* Navigation Links in the Middle (Desktop) */}
          <nav 
            className="desktop-nav"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '32px'
            }}
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                className={({ isActive }) => `nav-link ${isActive ? 'nav-link-active' : ''}`}
                style={({ isActive }) => ({
                  position: 'relative',
                  fontFamily: 'var(--font-heading)',
                  fontSize: '0.9rem',
                  fontWeight: 700,
                  letterSpacing: '0.04em',
                  textTransform: 'uppercase',
                  color: isActive ? '#00d5f5' : '#e2e8f0',
                  textDecoration: 'none',
                  padding: '8px 4px',
                  transition: 'color 0.2s ease',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px'
                })}
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <span 
                        style={{
                          width: '5px',
                          height: '5px',
                          borderRadius: '50%',
                          backgroundColor: '#00d5f5',
                          boxShadow: '0 0 8px #00d5f5'
                        }}
                      />
                    )}
                    {link.name}
                    {isActive && (
                      <span
                        style={{
                          position: 'absolute',
                          bottom: 0,
                          left: '50%',
                          transform: 'translateX(-50%)',
                          width: '100%',
                          height: '2px',
                          backgroundColor: '#00d5f5',
                          boxShadow: '0 0 10px #00d5f5',
                          borderRadius: '2px'
                        }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Right Action & Socials (Desktop) */}
          <div 
            className="desktop-actions"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '20px'
            }}
          >
            <SocialLinks variant="minimal" />

            <Link
              to="/contact?type=suggest"
              className="btn btn-primary btn-sm"
              style={{
                fontSize: '0.82rem',
                padding: '9px 20px',
                boxShadow: '0 0 16px rgba(0, 213, 245, 0.35)'
              }}
            >
              <Sparkles size={14} />
              <span>SUGGEST AN ITEM</span>
            </Link>
          </div>

          {/* Mobile Hamburger Toggle Button */}
          <button
            type="button"
            className="mobile-menu-toggle"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              display: 'none',
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(0, 213, 245, 0.25)',
              color: '#ffffff',
              padding: '10px',
              borderRadius: 'var(--radius-md)',
              cursor: 'pointer',
              zIndex: 110
            }}
          >
            {mobileMenuOpen ? <X size={24} color="#00d5f5" /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      <div
        className={`mobile-drawer-overlay ${mobileMenuOpen ? 'open' : ''}`}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          backgroundColor: 'rgba(6, 21, 45, 0.98)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          zIndex: 105,
          display: 'flex',
          flexDirection: 'column',
          padding: '100px 24px 40px 24px',
          opacity: mobileMenuOpen ? 1 : 0,
          pointerEvents: mobileMenuOpen ? 'auto' : 'none',
          transform: mobileMenuOpen ? 'translateY(0)' : 'translateY(-10px)',
          transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', flex: 1, justifyContent: 'center' }}>
          {navLinks.map((link, idx) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === '/'}
              onClick={() => setMobileMenuOpen(false)}
              style={({ isActive }) => ({
                fontFamily: 'var(--font-display)',
                fontSize: '1.8rem',
                fontWeight: 800,
                letterSpacing: '-0.02em',
                color: isActive ? '#00d5f5' : '#ffffff',
                textDecoration: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingBottom: '12px',
                borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
              })}
            >
              {({ isActive }) => (
                <>
                  <span>{link.name}</span>
                  {isActive && <span style={{ fontSize: '0.9rem', color: '#00d5f5', fontWeight: 600 }}>ACTIVE</span>}
                </>
              )}
            </NavLink>
          ))}
        </div>

        {/* Mobile Footer Inside Drawer */}
        <div style={{ paddingTop: '24px', borderTop: '1px solid rgba(0, 213, 245, 0.2)', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <Link
            to="/contact?type=suggest"
            onClick={() => setMobileMenuOpen(false)}
            className="btn btn-primary"
            style={{ width: '100%', justifyContent: 'center' }}
          >
            <span>SUGGEST AN ITEM</span>
            <ArrowRight size={18} />
          </Link>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '0.85rem', color: '#94a3b8' }}>Connect with us:</span>
            <SocialLinks variant="pill" showLabels={true} />
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .desktop-nav, .desktop-actions {
            display: none !important;
          }
          .mobile-menu-toggle {
            display: flex !important;
            align-items: center;
            justify-content: center;
          }
        }
      `}</style>
    </>
  );
}
