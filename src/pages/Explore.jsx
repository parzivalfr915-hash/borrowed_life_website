import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { 
  Sparkles, 
  Search, 
  Filter, 
  ArrowRight, 
  Tag, 
  Layers, 
  Camera, 
  Gamepad2, 
  Mountain, 
  Trophy, 
  BookOpen, 
  HelpCircle,
  CheckCircle,
  Eye,
  X,
  ShieldCheck,
  Send
} from 'lucide-react';
import ConceptBadge from '../components/ConceptBadge';
import SafeImage from '../components/SafeImage';
import { conceptItems } from '../data/items';

const filterCategories = [
  { id: 'ALL', label: 'ALL', icon: Layers },
  { id: 'TECH', label: 'TECH & GAMING', icon: Gamepad2, queryKey: 'tech' },
  { id: 'CREATOR', label: 'CREATOR GEAR', icon: Camera, queryKey: 'creator' },
  { id: 'SPORTS', label: 'SPORTS', icon: Trophy, queryKey: 'sports' },
  { id: 'OUTDOORS', label: 'OUTDOORS', icon: Mountain, queryKey: 'outdoors' },
  { id: 'STUDY', label: 'STUDY', icon: BookOpen, queryKey: 'study' }
];

export default function Explore() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeFilter, setActiveFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState(null);

  // Close modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedItem(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Sync category filter with URL search param ?category=...
  useEffect(() => {
    const categoryParam = searchParams.get('category');
    if (categoryParam) {
      const matched = filterCategories.find(
        (c) => c.queryKey === categoryParam.toLowerCase() || c.id === categoryParam.toUpperCase()
      );
      if (matched) {
        setActiveFilter(matched.id);
      }
    }
  }, [searchParams]);

  const handleFilterClick = (filterId) => {
    setActiveFilter(filterId);
    const selected = filterCategories.find((c) => c.id === filterId);
    if (selected && selected.queryKey) {
      setSearchParams({ category: selected.queryKey });
    } else {
      setSearchParams({});
    }
  };

  // Filter items based on active category & search query
  const filteredItems = conceptItems.filter((item) => {
    // Category match
    const categoryMatches =
      activeFilter === 'ALL' ||
      (activeFilter === 'TECH' && item.category === 'tech') ||
      (activeFilter === 'CREATOR' && item.category === 'creator') ||
      (activeFilter === 'SPORTS' && item.category === 'sports') ||
      (activeFilter === 'OUTDOORS' && item.category === 'outdoors') ||
      (activeFilter === 'STUDY' && item.category === 'study');

    // Search query match
    const query = searchQuery.toLowerCase().trim();
    const queryMatches =
      query === '' ||
      item.name.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query) ||
      item.tagline.toLowerCase().includes(query) ||
      item.tags.some((t) => t.toLowerCase().includes(query));

    return categoryMatches && queryMatches;
  });

  return (
    <div className="explore-page">
      {/* Official Required Concept Disclaimer Banner */}
      <ConceptBadge variant="banner" text="CONCEPT CATEGORIES — AVAILABILITY COMING SOON" />

      {/* Hero Section */}
      <section 
        style={{
          position: 'relative',
          paddingTop: '60px',
          paddingBottom: '40px',
          overflow: 'hidden'
        }}
      >
        <div className="container">
          <div style={{ maxWidth: '840px', margin: '0 auto', textAlign: 'center' }}>
            <span className="pill-badge" style={{ marginBottom: '20px' }}>
              <span className="pill-dot" />
              CAMPUS GEAR WISHLIST
            </span>

            {/* Exact Required Headline */}
            <h1
              className="font-display"
              style={{
                fontSize: 'clamp(2.6rem, 5.5vw, 4.4rem)',
                fontWeight: 900,
                letterSpacing: '-0.02em',
                lineHeight: 1.05,
                textTransform: 'uppercase',
                marginBottom: '20px',
                color: '#ffffff'
              }}
            >
              YOUR NEXT EXPERIENCE
              <br />
              <span className="text-cyan cyan-underline">STARTS HERE.</span>
            </h1>

            {/* Exact Required Supporting Text */}
            <p
              style={{
                fontSize: 'clamp(1.1rem, 2vw, 1.25rem)',
                color: '#cbd5e1',
                lineHeight: 1.6,
                marginBottom: '32px'
              }}
            >
              Discover the things that make projects, adventures, and student life better.
            </p>

            {/* Transparent Project Notice Card */}
            <div
              style={{
                background: 'rgba(0, 213, 245, 0.08)',
                border: '1px solid rgba(0, 213, 245, 0.25)',
                borderRadius: 'var(--radius-md)',
                padding: '14px 20px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '12px',
                textAlign: 'left',
                maxWidth: '680px'
              }}
            >
              <Sparkles size={20} color="#00d5f5" style={{ flexShrink: 0 }} />
              <span style={{ fontSize: '0.85rem', color: '#cbd5e1', lineHeight: 1.5 }}>
                <strong style={{ color: '#00d5f5' }}>Concept Phase:</strong> Items shown are concept categories designed for student pilot feedback. Vote for items to bring them to your campus hub!
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section style={{ marginBottom: '48px', position: 'sticky', top: 'var(--header-height, 80px)', zIndex: 40, backgroundColor: 'rgba(6, 21, 45, 0.95)', backdropFilter: 'blur(16px)', padding: '16px 0', borderBottom: '1px solid rgba(0, 213, 245, 0.15)' }}>
        <div className="container">
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '20px'
            }}
          >
            {/* Top row: Filter Pills + Search */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '16px'
              }}
            >
              {/* Category Filter Pills (ALL, TECH, CREATOR, SPORTS, OUTDOORS, STUDY) */}
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '8px',
                  alignItems: 'center'
                }}
                role="tablist"
                aria-label="Category filters"
              >
                {filterCategories.map((cat) => {
                  const Icon = cat.icon;
                  const isActive = activeFilter === cat.id;

                  return (
                    <button
                      key={cat.id}
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleFilterClick(cat.id)}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px',
                        padding: '10px 18px',
                        borderRadius: '9999px',
                        fontFamily: 'var(--font-heading)',
                        fontSize: '0.82rem',
                        fontWeight: 700,
                        letterSpacing: '0.04em',
                        textTransform: 'uppercase',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                        backgroundColor: isActive ? '#00d5f5' : 'rgba(255, 255, 255, 0.05)',
                        color: isActive ? '#06152d' : '#e2e8f0',
                        border: isActive ? '1px solid #00d5f5' : '1px solid rgba(255, 255, 255, 0.1)',
                        boxShadow: isActive ? '0 0 15px rgba(0, 213, 245, 0.4)' : 'none'
                      }}
                    >
                      <Icon size={14} />
                      <span>{cat.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Search Bar */}
              <div
                style={{
                  position: 'relative',
                  minWidth: '260px',
                  maxWidth: '320px',
                  flex: '1'
                }}
              >
                <Search
                  size={16}
                  style={{
                    position: 'absolute',
                    left: '14px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: '#94a3b8'
                  }}
                />
                <input
                  type="text"
                  placeholder="Search cameras, PS5, tents..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px 14px 10px 38px',
                    borderRadius: '9999px',
                    background: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid rgba(0, 213, 245, 0.25)',
                    color: '#ffffff',
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.88rem',
                    outline: 'none',
                    transition: 'border-color 0.2s ease'
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#00d5f5';
                    e.target.style.boxShadow = '0 0 12px rgba(0, 213, 245, 0.3)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'rgba(0, 213, 245, 0.25)';
                    e.target.style.boxShadow = 'none';
                  }}
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    style={{
                      position: 'absolute',
                      right: '12px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      color: '#94a3b8',
                      fontSize: '0.8rem',
                      cursor: 'pointer'
                    }}
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>

            {/* Results counter indicator */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.82rem', color: '#94a3b8' }}>
              <span>
                Showing <strong style={{ color: '#00d5f5' }}>{filteredItems.length}</strong> concept items in{' '}
                <strong style={{ color: '#ffffff' }}>
                  {filterCategories.find((c) => c.id === activeFilter)?.label || 'All'}
                </strong>
              </span>

              <span style={{ fontSize: '0.78rem', color: '#00d5f5', fontWeight: 600 }}>
                • ZERO INVENTORY CLAIMS • COMMUNITY VOTING ACTIVE
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Concept Items Grid */}
      <section style={{ paddingBottom: '80px' }}>
        <div className="container">
          {filteredItems.length === 0 ? (
            <div
              className="glass-card"
              style={{
                textAlign: 'center',
                padding: '60px 20px',
                maxWidth: '600px',
                margin: '0 auto'
              }}
            >
              <HelpCircle size={48} color="#00d5f5" style={{ marginBottom: '16px' }} />
              <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#ffffff', marginBottom: '8px' }}>
                No concept items matched "{searchQuery}"
              </h3>
              <p style={{ color: '#94a3b8', marginBottom: '24px' }}>
                We might not have added that item yet! Tell us what you'd like to see in our student borrowing hubs.
              </p>
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
                <button
                  type="button"
                  onClick={() => {
                    setActiveFilter('ALL');
                    setSearchQuery('');
                  }}
                  className="btn btn-secondary btn-sm"
                >
                  Reset Filters
                </button>
                <Link to="/contact?type=suggest" className="btn btn-primary btn-sm">
                  Suggest This Item
                </Link>
              </div>
            </div>
          ) : (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
                gap: '30px'
              }}
            >
              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  className="glass-card"
                  style={{
                    padding: '0',
                    display: 'flex',
                    flexDirection: 'column',
                    borderRadius: 'var(--radius-xl)',
                    border: '1px solid rgba(0, 213, 245, 0.25)',
                    overflow: 'hidden',
                    transition: 'transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease'
                  }}
                >
                  {/* Item Image with Concept Badge */}
                  <div 
                    style={{ position: 'relative', height: '230px', overflow: 'hidden', backgroundColor: '#0a1d3b', cursor: 'pointer' }}
                    onClick={() => setSelectedItem(item)}
                    title="Click to view kit specifications"
                  >
                    <SafeImage
                      src={item.image}
                      alt={item.name}
                      category={item.category}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transition: 'transform 0.5s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.transform = 'scale(1.08)';
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.transform = 'scale(1)';
                      }}
                    />
                    <div
                      style={{
                        position: 'absolute',
                        inset: 0,
                        background: 'linear-gradient(180deg, rgba(6, 21, 45, 0.2) 0%, rgba(6, 21, 45, 0.85) 100%)'
                      }}
                    />

                    {/* Quick View Spec Badge on Hover */}
                    <div
                      style={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        background: 'rgba(6, 21, 45, 0.9)',
                        color: '#00d5f5',
                        border: '1px solid #00d5f5',
                        padding: '6px 14px',
                        borderRadius: '9999px',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        opacity: 0,
                        transition: 'opacity 0.2s ease',
                        pointerEvents: 'none'
                      }}
                      className="card-quick-view"
                    >
                      <Eye size={14} />
                      <span>VIEW SPECS</span>
                    </div>

                    {/* Category Tag on Top Left */}
                    <span
                      style={{
                        position: 'absolute',
                        top: '14px',
                        left: '14px',
                        padding: '4px 10px',
                        borderRadius: '9999px',
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        background: 'rgba(6, 21, 45, 0.85)',
                        color: '#00d5f5',
                        border: '1px solid rgba(0, 213, 245, 0.35)',
                        backdropFilter: 'blur(6px)'
                      }}
                    >
                      {item.categoryName}
                    </span>

                    {/* Honest Concept Label on Top Right */}
                    <span
                      style={{
                        position: 'absolute',
                        top: '14px',
                        right: '14px',
                        padding: '4px 10px',
                        borderRadius: '9999px',
                        fontSize: '0.68rem',
                        fontWeight: 700,
                        letterSpacing: '0.06em',
                        textTransform: 'uppercase',
                        background: 'rgba(251, 191, 36, 0.15)',
                        color: '#fbbf24',
                        border: '1px solid rgba(251, 191, 36, 0.3)',
                        backdropFilter: 'blur(6px)'
                      }}
                    >
                      CONCEPT PILOT
                    </span>

                    {/* Tagline inside image footer */}
                    <div
                      style={{
                        position: 'absolute',
                        bottom: '12px',
                        left: '16px',
                        right: '16px'
                      }}
                    >
                      <span style={{ fontSize: '0.78rem', color: '#e2e8f0', fontWeight: 600, display: 'block' }}>
                        {item.tagline}
                      </span>
                    </div>
                  </div>

                  {/* Item Body Content */}
                  <div style={{ padding: '24px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div>
                      <h3
                        style={{
                          fontFamily: 'var(--font-heading)',
                          fontSize: '1.25rem',
                          fontWeight: 800,
                          color: '#ffffff',
                          marginBottom: '10px',
                          lineHeight: 1.25
                        }}
                      >
                        {item.name}
                      </h3>

                      <p style={{ fontSize: '0.9rem', color: '#94a3b8', lineHeight: 1.55, marginBottom: '16px' }}>
                        {item.description}
                      </p>

                      <div
                        style={{
                          padding: '10px 12px',
                          borderRadius: 'var(--radius-sm)',
                          background: 'rgba(255, 255, 255, 0.03)',
                          border: '1px solid rgba(255, 255, 255, 0.08)',
                          marginBottom: '16px'
                        }}
                      >
                        <div style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: '#00d5f5', fontWeight: 700, marginBottom: '2px' }}>
                          BEST FOR
                        </div>
                        <div style={{ fontSize: '0.82rem', color: '#cbd5e1' }}>
                          {item.idealFor}
                        </div>
                      </div>

                      {/* Micro Tags */}
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '20px' }}>
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            style={{
                              fontSize: '0.7rem',
                              padding: '2px 8px',
                              borderRadius: '4px',
                              background: 'rgba(0, 213, 245, 0.08)',
                              color: '#94a3b8',
                              border: '1px solid rgba(0, 213, 245, 0.15)'
                            }}
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Bottom CTA Row: Required "SUGGEST AN ITEM" */}
                    <div
                      style={{
                        paddingTop: '16px',
                        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '12px'
                      }}
                    >
                      <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600 }}>
                        Pilot Category
                      </div>

                      <Link
                        to={`/contact?type=suggest&item=${encodeURIComponent(item.name)}`}
                        className="btn btn-primary btn-sm"
                        style={{
                          fontSize: '0.78rem',
                          padding: '8px 16px'
                        }}
                      >
                        <span>SUGGEST AN ITEM</span>
                        <ArrowRight size={13} />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Bottom Suggestion Banner */}
          <div
            className="glass-card"
            style={{
              marginTop: '60px',
              padding: '40px',
              textAlign: 'center',
              border: '1px solid rgba(0, 213, 245, 0.35)',
              boxShadow: '0 0 35px rgba(0, 213, 245, 0.15)'
            }}
          >
            <span className="pill-badge" style={{ marginBottom: '14px' }}>
              <span className="pill-dot" />
              DON'T SEE WHAT YOU NEED?
            </span>
            <h3 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', fontWeight: 800, color: '#ffffff', marginBottom: '12px' }}>
              We're building this. Tell us what you'd like to borrow.
            </h3>
            <p style={{ maxWidth: '600px', margin: '0 auto 24px auto', color: '#94a3b8', fontSize: '0.95rem', lineHeight: 1.6 }}>
              Whether it's a specific drone kit, a 3D printer, or a high-end camera stabilizer, your request helps us decide what to stock for the campus pilot.
            </p>
            <Link to="/contact?type=suggest" className="btn btn-primary">
              <span>SUGGEST A NEW ITEM OR CATEGORY</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Interactive Item Specs & Request Modal (Completing User Journey 2) */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-item-title"
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(6, 21, 45, 0.88)',
            backdropFilter: 'blur(14px)',
            WebkitBackdropFilter: 'blur(14px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 200,
            padding: '20px'
          }}
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="glass-card"
            style={{
              maxWidth: '680px',
              width: '100%',
              maxHeight: '90vh',
              overflowY: 'auto',
              padding: '0',
              borderRadius: 'var(--radius-xl)',
              border: '1px solid #00d5f5',
              boxShadow: '0 0 50px rgba(0, 213, 245, 0.35)',
              backgroundColor: '#0a1f3d',
              position: 'relative'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Image Header */}
            <div style={{ position: 'relative', height: '260px', width: '100%', overflow: 'hidden' }}>
              <SafeImage
                src={selectedItem.image}
                alt={selectedItem.name}
                category={selectedItem.category}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(180deg, rgba(6, 21, 45, 0.2) 0%, rgba(10, 31, 61, 0.95) 100%)'
                }}
              />

              {/* Close Button */}
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close details"
                style={{
                  position: 'absolute',
                  top: '16px',
                  right: '16px',
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  background: 'rgba(6, 21, 45, 0.85)',
                  border: '1px solid rgba(0, 213, 245, 0.4)',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  zIndex: 10
                }}
              >
                <X size={20} />
              </button>

              <div style={{ position: 'absolute', bottom: '16px', left: '24px', right: '24px' }}>
                <span
                  style={{
                    display: 'inline-block',
                    padding: '4px 10px',
                    borderRadius: '9999px',
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    background: 'rgba(0, 213, 245, 0.15)',
                    color: '#00d5f5',
                    border: '1px solid rgba(0, 213, 245, 0.4)',
                    marginBottom: '8px'
                  }}
                >
                  {selectedItem.categoryName}
                </span>
                <h2
                  id="modal-item-title"
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.5rem',
                    fontWeight: 800,
                    color: '#ffffff',
                    lineHeight: 1.2
                  }}
                >
                  {selectedItem.name}
                </h2>
              </div>
            </div>

            {/* Modal Body */}
            <div style={{ padding: '24px 28px' }}>
              <div style={{ fontSize: '0.95rem', color: '#00d5f5', fontWeight: 600, marginBottom: '14px' }}>
                "{selectedItem.tagline}"
              </div>

              <p style={{ fontSize: '0.95rem', color: '#cbd5e1', lineHeight: 1.6, marginBottom: '20px' }}>
                {selectedItem.description}
              </p>

              {/* Best for Box */}
              <div
                style={{
                  padding: '14px 16px',
                  borderRadius: 'var(--radius-md)',
                  background: 'rgba(0, 213, 245, 0.06)',
                  border: '1px solid rgba(0, 213, 245, 0.2)',
                  marginBottom: '20px'
                }}
              >
                <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: '#00d5f5', fontWeight: 700, marginBottom: '4px' }}>
                  CAMPUS USE CASE
                </div>
                <div style={{ fontSize: '0.88rem', color: '#ffffff' }}>
                  {selectedItem.idealFor}
                </div>
              </div>

              {/* Tags */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '24px' }}>
                {selectedItem.tags.map((t) => (
                  <span
                    key={t}
                    style={{
                      fontSize: '0.75rem',
                      padding: '4px 10px',
                      borderRadius: '4px',
                      background: 'rgba(255, 255, 255, 0.05)',
                      color: '#94a3b8',
                      border: '1px solid rgba(255, 255, 255, 0.1)'
                    }}
                  >
                    #{t}
                  </span>
                ))}
              </div>

              {/* Pilot Transparency Note */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#fbbf24', fontSize: '0.82rem', marginBottom: '24px' }}>
                <ShieldCheck size={16} />
                <span>Concept Kit: Voting helps determine pilot stock on Bengaluru campuses.</span>
              </div>

              {/* Modal Actions */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'flex-end', paddingTop: '16px', borderTop: '1px solid rgba(255, 255, 255, 0.08)' }}>
                <Link
                  to={`/contact?type=suggest&item=${encodeURIComponent(selectedItem.name)}`}
                  className="btn btn-secondary btn-sm"
                  onClick={() => setSelectedItem(null)}
                >
                  <span>SUGGEST VARIANT</span>
                </Link>

                <Link
                  to={`/contact?type=borrow&item=${encodeURIComponent(selectedItem.name)}`}
                  className="btn btn-primary btn-sm"
                  onClick={() => setSelectedItem(null)}
                >
                  <Send size={14} />
                  <span>REQUEST IN PILOT BATCH</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
