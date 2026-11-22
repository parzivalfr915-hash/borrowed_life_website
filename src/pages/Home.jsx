import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Sparkles, 
  Camera, 
  Gamepad2, 
  Headphones, 
  Mountain, 
  Trophy, 
  BookOpen, 
  CheckCircle2, 
  ShieldCheck, 
  Share2, 
  Zap, 
  TrendingDown, 
  RefreshCw, 
  Users, 
  ExternalLink 
} from 'lucide-react';
import InteractiveBorrower from '../components/InteractiveBorrower';
import ConceptBadge from '../components/ConceptBadge';
import SocialLinks, { INSTAGRAM_URL, FACEBOOK_URL } from '../components/SocialLinks';
import SafeImage from '../components/SafeImage';
import { categories } from '../data/categories';
import { socialCampaignPosts } from '../data/socialPosts';

export default function Home() {
  const [activeHeroTab, setActiveHeroTab] = useState(0);

  const heroCollageItems = [
    {
      title: 'Sony Alpha 4K Cinema Kit',
      category: 'CREATOR GEAR',
      slug: 'creator',
      image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=700&q=80',
      tag: 'Fest & Capstone Ready'
    },
    {
      title: 'PlayStation 5 Console + Co-op',
      category: 'TECH & GAMING',
      slug: 'tech',
      image: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=700&q=80',
      tag: 'Weekend Game Night'
    },
    {
      title: 'Quechua 60L Trek & Tent Kit',
      category: 'OUTDOOR & ADVENTURE',
      slug: 'outdoors',
      image: 'https://images.unsplash.com/photo-1510312305653-8ed496efae75?auto=format&fit=crop&w=700&q=80',
      tag: 'Western Ghats Bound'
    },
    {
      title: 'Sony WH-1000XM5 ANC',
      category: 'DEEP FOCUS',
      slug: 'tech',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=80',
      tag: 'Hostel Noise Isolated'
    }
  ];

  return (
    <div className="home-page">
      {/* Concept Disclaimer Banner */}
      <ConceptBadge variant="banner" text="CONCEPT CATEGORIES — BENGALURU CAMPUS PILOT COMING SOON" />

      {/* =====================================================================
          1. HERO SECTION
          ===================================================================== */}
      <section className="hero-section">
        {/* Ambient Cyan Glows in Background */}
        <div 
          style={{
            position: 'absolute',
            top: '10%',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '650px',
            height: '400px',
            background: 'radial-gradient(circle, rgba(0, 213, 245, 0.18) 0%, rgba(6, 21, 45, 0) 70%)',
            filter: 'blur(60px)',
            pointerEvents: 'none',
            zIndex: 0
          }}
        />

        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="hero-grid">
            {/* Left Hero Content */}
            <div className="hero-content">
              {/* Campus Pill Badge */}
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '24px' }}>
                <span className="pill-badge">
                  <span className="pill-dot" />
                  BENGALURU STUDENT SHARING COLLECTIVE
                </span>
              </div>

              {/* Exact Required Headline */}
              <h1 className="hero-headline font-display">
                OWN LESS.
                <br />
                <span className="text-cyan cyan-underline">EXPERIENCE</span>
                <br />
                MORE.
              </h1>

              {/* Exact Required Supporting Copy */}
              <p className="hero-subcopy">
                Everything you need for the moments that matter—without needing to own it all.
              </p>

              {/* CTAs */}
              <div className="hero-ctas">
                {/* Primary CTA */}
                <Link to="/explore" className="btn btn-primary btn-lg">
                  <span>EXPLORE WHAT YOU CAN BORROW</span>
                  <ArrowRight size={18} />
                </Link>

                {/* Secondary CTA */}
                <a 
                  href="#community-journey" 
                  className="btn btn-secondary btn-lg"
                >
                  <Users size={18} />
                  <span>JOIN THE COMMUNITY</span>
                </a>
              </div>

              {/* Social Proof / Campus Micro Highlights */}
              <div className="hero-stats">
                <div>
                  <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', fontWeight: 800, color: '#00d5f5' }}>
                    5 Core
                  </div>
                  <div style={{ fontSize: '0.8rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Concept Hubs
                  </div>
                </div>

                <div style={{ width: '1px', height: '32px', background: 'rgba(255, 255, 255, 0.1)' }} />

                <div>
                  <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', fontWeight: 800, color: '#00d5f5' }}>
                    100% Student
                  </div>
                  <div style={{ fontSize: '0.8rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    First Community
                  </div>
                </div>

                <div style={{ width: '1px', height: '32px', background: 'rgba(255, 255, 255, 0.1)' }} />

                <div>
                  <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', fontWeight: 800, color: '#00d5f5' }}>
                    Bengaluru
                  </div>
                  <div style={{ fontSize: '0.8rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Campus Focus
                  </div>
                </div>
              </div>
            </div>

            {/* Right Hero Visual Collage */}
            <div className="hero-visual-container">
              {/* Main Card with Glowing Border */}
              <div className="hero-card glass-card animate-float">
                {/* Collage Header Pill */}
                <div 
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '8px 12px 14px 12px',
                    borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#00d5f5' }} />
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#00d5f5', fontWeight: 700, letterSpacing: '0.08em' }}>
                      COLLEGE GEAR WISHLIST
                    </span>
                  </div>
                  <span style={{ fontSize: '0.72rem', color: '#94a3b8', fontWeight: 600 }}>PILOT BATCH 01</span>
                </div>

                {/* Main Hero Photo: College Student + Gear */}
                <div
                  style={{
                    position: 'relative',
                    height: '320px',
                    borderRadius: 'var(--radius-lg)',
                    overflow: 'hidden',
                    marginTop: '12px',
                    backgroundColor: '#0a1d3b'
                  }}
                >
                  <SafeImage
                    src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=80"
                    alt="College students collaborating with creative equipment"
                    category="campus"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover'
                    }}
                  />
                  <div 
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(180deg, rgba(6, 21, 45, 0.1) 0%, rgba(6, 21, 45, 0.85) 100%)'
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      bottom: '16px',
                      left: '16px',
                      right: '16px'
                    }}
                  >
                    <span style={{ fontSize: '0.75rem', color: '#00d5f5', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                      CAMPUS COLLABORATION
                    </span>
                    <h3 style={{ fontSize: '1.25rem', color: '#ffffff', fontWeight: 800 }}>
                      Access the gear for your next big college milestone.
                    </h3>
                  </div>
                </div>

                {/* Micro Collage Floating Strips */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(4, 1fr)',
                    gap: '10px',
                    marginTop: '12px'
                  }}
                >
                  {heroCollageItems.map((item, idx) => (
                    <div
                      key={item.title}
                      onClick={() => setActiveHeroTab(idx)}
                      style={{
                        position: 'relative',
                        height: '75px',
                        borderRadius: 'var(--radius-md)',
                        overflow: 'hidden',
                        cursor: 'pointer',
                        border: activeHeroTab === idx ? '2px solid #00d5f5' : '1px solid rgba(255, 255, 255, 0.1)',
                        boxShadow: activeHeroTab === idx ? '0 0 15px rgba(0, 213, 245, 0.5)' : 'none',
                        transition: 'all 0.2s ease'
                      }}
                    >
                      <SafeImage
                        src={item.image}
                        alt={item.title}
                        category={item.slug || 'creator'}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                      <div 
                        style={{
                          position: 'absolute',
                          inset: 0,
                          background: 'rgba(6, 21, 45, 0.4)'
                        }}
                      />
                    </div>
                  ))}
                </div>

                {/* Active Tab Preview */}
                <div
                  style={{
                    marginTop: '12px',
                    padding: '12px 14px',
                    borderRadius: 'var(--radius-md)',
                    background: 'rgba(0, 213, 245, 0.08)',
                    border: '1px solid rgba(0, 213, 245, 0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                  }}
                >
                  <div>
                    <div style={{ fontSize: '0.72rem', color: '#00d5f5', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                      {heroCollageItems[activeHeroTab].category}
                    </div>
                    <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#ffffff' }}>
                      {heroCollageItems[activeHeroTab].title}
                    </div>
                  </div>
                  <Link
                    to={`/explore?category=${heroCollageItems[activeHeroTab].slug}`}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      fontSize: '0.78rem',
                      fontWeight: 700,
                      color: '#00d5f5'
                    }}
                  >
                    <span>VIEW</span>
                    <ArrowRight size={12} />
                  </Link>
                </div>
              </div>

              {/* Floating Orbit Sticker Badge */}
              <div className="animate-float-reverse hero-badge-orbit">
                <Sparkles size={14} />
                <span>BORROW • LEND • SHARE</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. THE PROBLEM SECTION
          ===================================================================== */}
      <section className="section-py" style={{ backgroundColor: '#040d1c', position: 'relative' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">
              <TrendingDown size={16} />
              THE STUDENT DILEMMA
            </span>
            <h2 className="section-title">
              WHY BUY SOMETHING
              <br />
              <span className="text-cyan">YOU'LL BARELY USE?</span>
            </h2>
            <p className="section-description">
              College life is packed with ambitions, projects, and weekend getaways. But owning everything is expensive, clutter-heavy, and unsustainable.
            </p>
          </div>

          {/* 3 Visually Distinct Problem Cards */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '28px'
            }}
          >
            {/* Card 1: One-Time Needs */}
            <div 
              className="glass-card"
              style={{
                borderTop: '3px solid #00d5f5',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}
            >
              <div>
                <div 
                  style={{
                    width: '56px',
                    height: '56px',
                    borderRadius: 'var(--radius-md)',
                    background: 'rgba(0, 213, 245, 0.1)',
                    border: '1px solid rgba(0, 213, 245, 0.3)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#00d5f5',
                    marginBottom: '24px'
                  }}
                >
                  <Camera size={26} />
                </div>

                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: '#00d5f5', fontWeight: 700, letterSpacing: '0.08em' }}>
                  PROBLEM 01
                </span>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 800, marginTop: '8px', marginBottom: '16px', color: '#ffffff' }}>
                  ONE-TIME NEEDS
                </h3>
                <p style={{ fontSize: '1rem', color: '#94a3b8', lineHeight: 1.6 }}>
                  Sometimes you need something for one project, one event, one trip, or one experience. Buying a ₹70,000 camera for a 3-day fest assignment simply makes zero sense.
                </p>
              </div>

              <div style={{ marginTop: '28px', paddingTop: '16px', borderTop: '1px solid rgba(255, 255, 255, 0.08)', fontSize: '0.85rem', color: '#00d5f5', fontWeight: 600 }}>
                ✓ Solution: Borrow for the weekend, return on Monday
              </div>
            </div>

            {/* Card 2: Student Budgets */}
            <div 
              className="glass-card"
              style={{
                borderTop: '3px solid #00d5f5',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}
            >
              <div>
                <div 
                  style={{
                    width: '56px',
                    height: '56px',
                    borderRadius: 'var(--radius-md)',
                    background: 'rgba(0, 213, 245, 0.1)',
                    border: '1px solid rgba(0, 213, 245, 0.3)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#00d5f5',
                    marginBottom: '24px'
                  }}
                >
                  <TrendingDown size={26} />
                </div>

                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: '#00d5f5', fontWeight: 700, letterSpacing: '0.08em' }}>
                  PROBLEM 02
                </span>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 800, marginTop: '8px', marginBottom: '16px', color: '#ffffff' }}>
                  STUDENT BUDGETS
                </h3>
                <p style={{ fontSize: '1rem', color: '#94a3b8', lineHeight: 1.6 }}>
                  Getting access to expensive equipment doesn't always mean you need to purchase it. High upfront hardware costs lock talented students out of opportunities.
                </p>
              </div>

              <div style={{ marginTop: '28px', paddingTop: '16px', borderTop: '1px solid rgba(255, 255, 255, 0.08)', fontSize: '0.85rem', color: '#00d5f5', fontWeight: 600 }}>
                ✓ Solution: Micro-access within normal monthly pocket money
              </div>
            </div>

            {/* Card 3: Clutter & Waste */}
            <div 
              className="glass-card"
              style={{
                borderTop: '3px solid #00d5f5',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}
            >
              <div>
                <div 
                  style={{
                    width: '56px',
                    height: '56px',
                    borderRadius: 'var(--radius-md)',
                    background: 'rgba(0, 213, 245, 0.1)',
                    border: '1px solid rgba(0, 213, 245, 0.3)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#00d5f5',
                    marginBottom: '24px'
                  }}
                >
                  <RefreshCw size={26} />
                </div>

                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: '#00d5f5', fontWeight: 700, letterSpacing: '0.08em' }}>
                  PROBLEM 03
                </span>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 800, marginTop: '8px', marginBottom: '16px', color: '#ffffff' }}>
                  CLUTTER & WASTE
                </h3>
                <p style={{ fontSize: '1rem', color: '#94a3b8', lineHeight: 1.6 }}>
                  Smarter access can help us make better use of the things we already have. Hostels and apartments are tiny—items bought in impulse end up gathering dust under beds.
                </p>
              </div>

              <div style={{ marginTop: '28px', paddingTop: '16px', borderTop: '1px solid rgba(255, 255, 255, 0.08)', fontSize: '0.85rem', color: '#00d5f5', fontWeight: 600 }}>
                ✓ Solution: Maximize item utilization across the campus
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. CATEGORY EXPLORATION
          ===================================================================== */}
      <section className="section-py" style={{ position: 'relative' }}>
        <div className="container">
          <div 
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              gap: '24px',
              marginBottom: '48px'
            }}
          >
            <div>
              <span className="section-eyebrow">
                <Sparkles size={16} />
                CAMPUS INVENTORY CONCEPTS
              </span>
              <h2 className="section-title" style={{ marginBottom: '8px' }}>
                WHAT ARE YOU <span className="text-cyan">LOOKING FOR?</span>
              </h2>
              <p style={{ color: '#94a3b8', maxWidth: '580px' }}>
                Click any category to browse concept gear bundles or suggest items you need on your campus.
              </p>
            </div>

            <Link to="/explore" className="btn btn-secondary">
              <span>VIEW ALL CATEGORIES</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          {/* 5 Category Cards */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '24px'
            }}
          >
            {categories.map((cat) => (
              <Link
                key={cat.id}
                to={`/explore?category=${cat.slug}`}
                className="glass-card glass-card-interactive"
                style={{
                  padding: '0',
                  display: 'flex',
                  flexDirection: 'column',
                  textDecoration: 'none'
                }}
              >
                {/* Image Header */}
                <div style={{ position: 'relative', height: '200px', overflow: 'hidden' }}>
                  <SafeImage
                    src={cat.image}
                    alt={cat.name}
                    category={cat.slug}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.4s ease'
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
                      background: 'linear-gradient(180deg, rgba(6, 21, 45, 0.1) 0%, rgba(6, 21, 45, 0.8) 100%)'
                    }}
                  />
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
                      border: '1px solid rgba(0, 213, 245, 0.3)'
                    }}
                  >
                    {cat.itemsCount}
                  </span>
                </div>

                {/* Card Body */}
                <div style={{ padding: '24px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    <h3
                      style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.3rem',
                        fontWeight: 800,
                        color: '#ffffff',
                        marginBottom: '8px'
                      }}
                    >
                      {cat.name}
                    </h3>
                    <p style={{ fontSize: '0.9rem', color: '#94a3b8', lineHeight: 1.5, marginBottom: '16px' }}>
                      {cat.description}
                    </p>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      paddingTop: '16px',
                      borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                      color: '#00d5f5',
                      fontSize: '0.85rem',
                      fontWeight: 700
                    }}
                  >
                    <span>EXPLORE GEAR</span>
                    <ArrowRight size={14} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. HOW IT WORKS
          ===================================================================== */}
      <section className="section-py" style={{ backgroundColor: '#040d1c', position: 'relative' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">
              <Zap size={16} />
              THE PROCESS
            </span>
            <h2 className="section-title">
              HOW BORROWED LIFE <span className="text-cyan">WORKS</span>
            </h2>
            <p className="section-description">
              A streamlined three-step campus workflow designed for trust, verified college IDs, and zero friction.
            </p>
          </div>

          {/* Three-Step Process Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '32px',
              position: 'relative'
            }}
          >
            {/* Step 1 */}
            <div
              className="glass-card"
              style={{
                position: 'relative',
                padding: '40px 32px',
                border: '1px solid rgba(0, 213, 245, 0.2)'
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '3.5rem',
                  fontWeight: 900,
                  color: 'rgba(0, 213, 245, 0.25)',
                  lineHeight: 1,
                  marginBottom: '16px'
                }}
              >
                01
              </div>

              <h3 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#ffffff', marginBottom: '12px' }}>
                EXPLORE
              </h3>
              <p style={{ fontSize: '1rem', color: '#94a3b8', lineHeight: 1.6, marginBottom: '24px' }}>
                Find the equipment or items you need. Browse verified gear bundles curated specifically for college project requirements and weekend adventures.
              </p>

              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#00d5f5', fontSize: '0.85rem', fontWeight: 600 }}>
                <CheckCircle2 size={16} />
                <span>Specs & gear guides included</span>
              </div>
            </div>

            {/* Step 2 */}
            <div
              className="glass-card"
              style={{
                position: 'relative',
                padding: '40px 32px',
                border: '1px solid rgba(0, 213, 245, 0.35)',
                boxShadow: '0 0 30px rgba(0, 213, 245, 0.15)'
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '3.5rem',
                  fontWeight: 900,
                  color: '#00d5f5',
                  lineHeight: 1,
                  marginBottom: '16px'
                }}
              >
                02
              </div>

              <h3 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#ffffff', marginBottom: '12px' }}>
                REQUEST
              </h3>
              <p style={{ fontSize: '1rem', color: '#94a3b8', lineHeight: 1.6, marginBottom: '24px' }}>
                Tell us what you're looking for and when you need it. Verify your student ID and schedule a convenient on-campus pickup at designated campus hubs.
              </p>

              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#00d5f5', fontSize: '0.85rem', fontWeight: 600 }}>
                <ShieldCheck size={16} />
                <span>Student ID verification</span>
              </div>
            </div>

            {/* Step 3 */}
            <div
              className="glass-card"
              style={{
                position: 'relative',
                padding: '40px 32px',
                border: '1px solid rgba(0, 213, 245, 0.2)'
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '3.5rem',
                  fontWeight: 900,
                  color: 'rgba(0, 213, 245, 0.25)',
                  lineHeight: 1,
                  marginBottom: '16px'
                }}
              >
                03
              </div>

              <h3 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#ffffff', marginBottom: '12px' }}>
                EXPERIENCE
              </h3>
              <p style={{ fontSize: '1rem', color: '#94a3b8', lineHeight: 1.6, marginBottom: '24px' }}>
                Make the most of it and return it when you're done. Film your project, play your tournament, or conquer that peak, then drop it off safely.
              </p>

              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#00d5f5', fontSize: '0.85rem', fontWeight: 600 }}>
                <RefreshCw size={16} />
                <span>Hassle-free return check</span>
              </div>
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: '48px' }}>
            <Link to="/how-it-works" className="btn btn-primary">
              <span>EXPLORE COMPLETE HOW IT WORKS & FAQ</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. INTERACTIVE SECTION: WHAT WOULD YOU BORROW?
          ===================================================================== */}
      <section className="section-py" style={{ position: 'relative' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">
              <Sparkles size={16} />
              INTERACTIVE SELECTOR
            </span>
            <h2 className="section-title">
              WHAT WOULD <span className="text-cyan">YOU BORROW?</span>
            </h2>
            <p className="section-description">
              Tap an item below to see how Borrowed Life fits into your college schedule and vote for what we stock first.
            </p>
          </div>

          {/* Genuine Working Interactive Component */}
          <InteractiveBorrower />
        </div>
      </section>

      {/* =====================================================================
          6. BRAND PROMISE
          ===================================================================== */}
      <section className="section-py" style={{ backgroundColor: '#040d1c', position: 'relative' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">
              <Share2 size={16} />
              THE BORROWED LIFE PHILOSOPHY
            </span>
            <h2 className="section-title">
              YOUR CAMPUS.
              <br />
              <span className="text-cyan">YOUR COMMUNITY. SHARED.</span>
            </h2>
            <p className="section-description">
              Built on the belief that college experiences should not be gated by what you can afford to own outright.
            </p>
          </div>

          {/* 4 Benefit Blocks */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '24px'
            }}
          >
            {/* Benefit 1 */}
            <div className="glass-card" style={{ padding: '32px' }}>
              <div 
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '50%',
                  background: 'rgba(0, 213, 245, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#00d5f5',
                  marginBottom: '20px'
                }}
              >
                <TrendingDown size={24} />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#ffffff', marginBottom: '10px' }}>
                SAVE MONEY
              </h3>
              <p style={{ fontSize: '0.95rem', color: '#94a3b8', lineHeight: 1.6 }}>
                Access items without purchasing everything. Spend your college budget on actual travel, events, and experiences instead of depreciating hardware.
              </p>
            </div>

            {/* Benefit 2 */}
            <div className="glass-card" style={{ padding: '32px' }}>
              <div 
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '50%',
                  background: 'rgba(0, 213, 245, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#00d5f5',
                  marginBottom: '20px'
                }}
              >
                <RefreshCw size={24} />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#ffffff', marginBottom: '10px' }}>
                BUY LESS, WASTE LESS
              </h3>
              <p style={{ fontSize: '0.95rem', color: '#94a3b8', lineHeight: 1.6 }}>
                Encourage smarter consumption. By maximizing the use cycle of cameras, tents, and tech across hundreds of students, we cut dorm room clutter.
              </p>
            </div>

            {/* Benefit 3 */}
            <div className="glass-card" style={{ padding: '32px' }}>
              <div 
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '50%',
                  background: 'rgba(0, 213, 245, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#00d5f5',
                  marginBottom: '20px'
                }}
              >
                <Users size={24} />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#ffffff', marginBottom: '10px' }}>
                SHARE WITHIN CAMPUS
              </h3>
              <p style={{ fontSize: '0.95rem', color: '#94a3b8', lineHeight: 1.6 }}>
                Build a student community. Connect with peers from Christ, PES, RV, and Bengaluru institutions who share your creative and athletic passions.
              </p>
            </div>

            {/* Benefit 4 */}
            <div className="glass-card" style={{ padding: '32px' }}>
              <div 
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '50%',
                  background: 'rgba(0, 213, 245, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#00d5f5',
                  marginBottom: '20px'
                }}
              >
                <Zap size={24} />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#ffffff', marginBottom: '10px' }}>
                ACCESS MORE
              </h3>
              <p style={{ fontSize: '0.95rem', color: '#94a3b8', lineHeight: 1.6 }}>
                Enjoy more experiences without owning everything. Say yes to impromptu road trips, short film competitions, and game nights anytime.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          7. FOLLOW THE JOURNEY (Social Media Campaign Integration)
          ===================================================================== */}
      <section id="community-journey" className="section-py" style={{ position: 'relative' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">
              <Users size={16} />
              COMMUNITY & SOCIAL CAMPAIGN
            </span>
            <h2 className="section-title">
              FOLLOW THE <span className="text-cyan">JOURNEY</span>
            </h2>
            <p className="section-description">
              See what we're building, vote on what you want to borrow, and become part of the Borrowed Life community.
            </p>

            {/* Direct Official Social Action Buttons */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', marginTop: '28px', flexWrap: 'wrap' }}>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                style={{ padding: '14px 28px' }}
              >
                <span>FOLLOW ON INSTAGRAM</span>
                <ExternalLink size={16} />
              </a>

              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
                style={{ padding: '14px 28px' }}
              >
                <span>FOLLOW ON FACEBOOK</span>
                <ExternalLink size={16} />
              </a>
            </div>
          </div>

          {/* Social Campaign Showcase Grid: Real Graphics from the Project */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '24px'
            }}
          >
            {socialCampaignPosts.map((post) => (
              <a
                key={post.id}
                href={post.link}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card"
                style={{
                  padding: '16px',
                  borderRadius: 'var(--radius-lg)',
                  textDecoration: 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'transform 0.3s ease, border-color 0.3s ease'
                }}
              >
                <div
                  style={{
                    borderRadius: 'var(--radius-md)',
                    overflow: 'hidden',
                    position: 'relative',
                    aspectRatio: '4/5',
                    backgroundColor: '#0a1d3b',
                    marginBottom: '16px'
                  }}
                >
                  <SafeImage
                    src={post.image}
                    alt={post.title}
                    category="campus"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover'
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      top: '12px',
                      right: '12px',
                      background: 'rgba(6, 21, 45, 0.85)',
                      color: '#00d5f5',
                      padding: '4px 10px',
                      borderRadius: '9999px',
                      fontSize: '0.7rem',
                      fontWeight: 700,
                      backdropFilter: 'blur(6px)',
                      border: '1px solid rgba(0, 213, 245, 0.3)'
                    }}
                  >
                    @borrowedlife.in
                  </div>
                </div>

                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    <span style={{ fontSize: '0.75rem', color: '#00d5f5', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                      {post.tagline}
                    </span>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#ffffff', margin: '4px 0 8px 0' }}>
                      {post.title}
                    </h3>
                    <p style={{ fontSize: '0.85rem', color: '#94a3b8', lineHeight: 1.5 }}>
                      {post.description}
                    </p>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '16px', color: '#00d5f5', fontSize: '0.82rem', fontWeight: 700 }}>
                    <span>View Campaign Post</span>
                    <ArrowRight size={14} />
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          8. FINAL CTA SECTION
          ===================================================================== */}
      <section 
        className="final-cta-section"
        style={{
          backgroundColor: '#040d1c',
          padding: '100px 0',
          position: 'relative',
          borderTop: '1px solid rgba(0, 213, 245, 0.2)',
          borderBottom: '1px solid rgba(0, 213, 245, 0.2)'
        }}
      >
        <div 
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '600px',
            height: '350px',
            background: 'radial-gradient(circle, rgba(0, 213, 245, 0.15) 0%, transparent 70%)',
            filter: 'blur(50px)',
            pointerEvents: 'none'
          }}
        />

        <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <span className="pill-badge" style={{ marginBottom: '24px' }}>
            <span className="pill-dot" />
            JOIN THE MOVEMENT
          </span>

          <h2
            className="font-display"
            style={{
              fontSize: 'clamp(2.6rem, 5vw, 4.5rem)',
              fontWeight: 900,
              letterSpacing: '-0.02em',
              lineHeight: 1.05,
              textTransform: 'uppercase',
              color: '#ffffff',
              marginBottom: '20px'
            }}
          >
            BE PART OF
            <br />
            <span className="text-cyan cyan-underline">BORROWED LIFE.</span>
          </h2>

          <p
            style={{
              fontSize: 'clamp(1.1rem, 2vw, 1.3rem)',
              color: '#cbd5e1',
              maxWidth: '640px',
              margin: '0 auto 40px auto',
              lineHeight: 1.6
            }}
          >
            We're building a smarter way for students to access the things they need.
          </p>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '18px',
              marginBottom: '48px'
            }}
          >
            <Link to="/explore" className="btn btn-primary btn-lg">
              <span>EXPLORE</span>
              <ArrowRight size={18} />
            </Link>

            <Link to="/contact" className="btn btn-secondary btn-lg">
              <span>CONTACT US</span>
            </Link>
          </div>

          {/* Social Integration */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '14px' }}>
            <span style={{ fontSize: '0.85rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600 }}>
              Connect with @borrowedlife.in
            </span>
            <SocialLinks variant="pill" showLabels={true} />
          </div>
        </div>
      </section>
    </div>
  );
}
