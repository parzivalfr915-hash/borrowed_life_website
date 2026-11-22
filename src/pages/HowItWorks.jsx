import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, 
  Search, 
  Send, 
  RefreshCw, 
  ShieldCheck, 
  CheckCircle2, 
  ChevronDown, 
  ChevronUp, 
  ArrowRight, 
  Users, 
  IdCard, 
  MapPin, 
  HelpCircle 
} from 'lucide-react';
import ConceptBadge from '../components/ConceptBadge';
import { faqs } from '../data/faqs';
import SocialLinks, { INSTAGRAM_URL, FACEBOOK_URL } from '../components/SocialLinks';

export default function HowItWorks() {
  const [openFaqId, setOpenFaqId] = useState('what-is-borrowed-life');

  const toggleFaq = (id) => {
    setOpenFaqId(openFaqId === id ? null : id);
  };

  const steps = [
    {
      num: '01',
      title: 'EXPLORE',
      subhead: 'Find the item you need.',
      desc: 'Browse our curated student gear categories—from 4K camera bundles and PS5 consoles to trekking backpacks and exam reference guides. View full specifications, accessories included, and recommended college use cases.',
      icon: Search,
      badge: 'Step 01 / Discovery',
      highlights: [
        'Curated bundles ready for student projects',
        'Transparent specs with all accessories included',
        'Campus-oriented recommendations'
      ]
    },
    {
      num: '02',
      title: 'REQUEST',
      subhead: "Tell us what you're looking for.",
      desc: 'Pick your dates and duration. Verify your active student status with your official college ID and institutional email. Choose your nearest Bengaluru campus pickup hub for convenient, safe handover.',
      icon: Send,
      badge: 'Step 02 / Campus Handover',
      highlights: [
        'Quick student ID verification',
        'Convenient physical campus pickup hubs',
        'No multi-thousand-rupee upfront purchase required'
      ]
    },
    {
      num: '03',
      title: 'EXPERIENCE',
      subhead: 'Use it, enjoy it, and return it.',
      desc: 'Shoot your festival film, host a memorable hostel tournament, or climb that weekend peak. When your loan window wraps up, return the gear cleanly at your campus hub so the next student can create.',
      icon: RefreshCw,
      badge: 'Step 03 / Return & Circularity',
      highlights: [
        'Full freedom to create and explore',
        'Simple physical return condition check',
        'Contribute to a shared, sustainable campus'
      ]
    }
  ];

  return (
    <div className="how-it-works-page">
      <ConceptBadge variant="banner" text="HOW BORROWED LIFE OPERATES — DESIGNED FOR CAMPUS TRUST" />

      {/* Hero Section */}
      <section 
        style={{
          position: 'relative',
          paddingTop: '80px',
          paddingBottom: '80px',
          overflow: 'hidden'
        }}
      >
        <div 
          style={{
            position: 'absolute',
            top: 0,
            left: '50%',
            transform: 'translateX(-50%)',
            width: '600px',
            height: '400px',
            background: 'radial-gradient(circle, rgba(0, 213, 245, 0.15) 0%, transparent 70%)',
            filter: 'blur(50px)',
            pointerEvents: 'none'
          }}
        />

        <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <span className="pill-badge" style={{ marginBottom: '20px' }}>
            <span className="pill-dot" />
            THE 3-STEP CYCLE
          </span>

          {/* Exact Required Headline */}
          <h1
            className="font-display"
            style={{
              fontSize: 'clamp(3rem, 7vw, 5.5rem)',
              fontWeight: 900,
              letterSpacing: '-0.03em',
              lineHeight: 0.95,
              textTransform: 'uppercase',
              marginBottom: '28px',
              color: '#ffffff'
            }}
          >
            ACCESS.
            <br />
            <span className="text-cyan cyan-underline">EXPERIENCE.</span>
            <br />
            RETURN.
          </h1>

          <p
            style={{
              fontSize: 'clamp(1.1rem, 2vw, 1.3rem)',
              color: '#cbd5e1',
              maxWidth: '680px',
              margin: '0 auto 40px auto',
              lineHeight: 1.6
            }}
          >
            A simple, secure, student-first workflow designed to replace expensive ownership with easy, trusted campus sharing.
          </p>
        </div>
      </section>

      {/* 3 Impressive Steps Section */}
      <section className="section-py" style={{ backgroundColor: '#040d1c', position: 'relative' }}>
        <div className="container">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}>
            {steps.map((step, idx) => {
              const Icon = step.icon;
              const isEven = idx % 2 === 1;

              return (
                <div
                  key={step.num}
                  className="glass-card"
                  style={{
                    padding: '48px',
                    borderRadius: 'var(--radius-xl)',
                    border: '1px solid rgba(0, 213, 245, 0.3)',
                    boxShadow: '0 0 35px rgba(0, 213, 245, 0.1)',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '40px',
                    alignItems: 'center'
                  }}
                >
                  {/* Step Number & Visual */}
                  <div style={{ order: isEven ? 2 : 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
                      <span
                        className="font-display"
                        style={{
                          fontSize: 'clamp(4rem, 8vw, 6.5rem)',
                          fontWeight: 900,
                          color: '#00d5f5',
                          lineHeight: 0.9,
                          textShadow: '0 0 30px rgba(0, 213, 245, 0.4)'
                        }}
                      >
                        {step.num}
                      </span>
                      <div>
                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: '#00d5f5', fontWeight: 700, letterSpacing: '0.08em', display: 'block' }}>
                          {step.badge}
                        </span>
                        <h2
                          className="font-display"
                          style={{
                            fontSize: 'clamp(2rem, 4vw, 3rem)',
                            fontWeight: 900,
                            color: '#ffffff',
                            lineHeight: 1
                          }}
                        >
                          {step.title}
                        </h2>
                      </div>
                    </div>

                    <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#00d5f5', marginBottom: '16px' }}>
                      "{step.subhead}"
                    </h3>

                    <p style={{ fontSize: '1.05rem', color: '#cbd5e1', lineHeight: 1.7, marginBottom: '24px' }}>
                      {step.desc}
                    </p>
                  </div>

                  {/* Highlights Card */}
                  <div
                    style={{
                      order: isEven ? 1 : 2,
                      padding: '32px',
                      borderRadius: 'var(--radius-lg)',
                      background: 'rgba(0, 213, 245, 0.05)',
                      border: '1px solid rgba(0, 213, 245, 0.2)'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
                      <Icon size={24} color="#00d5f5" />
                      <span style={{ fontFamily: 'var(--font-heading)', fontSize: '0.9rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#ffffff' }}>
                        KEY WORKFLOW HIGHLIGHTS
                      </span>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                      {step.highlights.map((h, i) => (
                        <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                          <CheckCircle2 size={18} color="#00d5f5" style={{ flexShrink: 0, marginTop: '2px' }} />
                          <span style={{ fontSize: '0.95rem', color: '#cbd5e1', lineHeight: 1.5 }}>
                            {h}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Campus Trust & Safety Architecture */}
      <section className="section-py" style={{ position: 'relative' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">
              <ShieldCheck size={16} />
              PEER TRUST ARCHITECTURE
            </span>
            <h2 className="section-title">
              DESIGNED FOR <span className="text-cyan">CAMPUS SAFETY</span>
            </h2>
            <p className="section-description">
              How Borrowed Life protects lenders, borrowers, and high-value gear through student accountability.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '28px'
            }}
          >
            {/* Trust Element 1 */}
            <div className="glass-card" style={{ padding: '32px' }}>
              <div style={{ color: '#00d5f5', marginBottom: '20px' }}>
                <IdCard size={32} />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#ffffff', marginBottom: '10px' }}>
                Verified College Credentials
              </h3>
              <p style={{ fontSize: '0.95rem', color: '#94a3b8', lineHeight: 1.6 }}>
                Every participant verifies with an official college photo ID and institutional email (`.edu` / `.ac.in`), ensuring mutual campus accountability.
              </p>
            </div>

            {/* Trust Element 2 */}
            <div className="glass-card" style={{ padding: '32px' }}>
              <div style={{ color: '#00d5f5', marginBottom: '20px' }}>
                <MapPin size={32} />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#ffffff', marginBottom: '10px' }}>
                Physical Campus Hubs
              </h3>
              <p style={{ fontSize: '0.95rem', color: '#94a3b8', lineHeight: 1.6 }}>
                No risky meetups with strangers. Handover and returns occur at designated, secure on-campus student union or library spots.
              </p>
            </div>

            {/* Trust Element 3 */}
            <div className="glass-card" style={{ padding: '32px' }}>
              <div style={{ color: '#00d5f5', marginBottom: '20px' }}>
                <CheckCircle2 size={32} />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#ffffff', marginBottom: '10px' }}>
                Transparent Condition Audits
              </h3>
              <p style={{ fontSize: '0.95rem', color: '#94a3b8', lineHeight: 1.6 }}>
                Both parties run through a rapid 2-minute digital checklist upon pickup and return to ensure lenses, batteries, and cords are intact.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          FAQ ACCORDION SECTION
          ===================================================================== */}
      <section className="section-py" style={{ backgroundColor: '#040d1c', position: 'relative' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">
              <HelpCircle size={16} />
              FREQUENTLY ASKED QUESTIONS
            </span>
            <h2 className="section-title">
              EVERYTHING YOU <span className="text-cyan">NEED TO KNOW</span>
            </h2>
            <p className="section-description">
              Get answers about our campus pilot, category wishlists, and how to get involved.
            </p>
          </div>

          <div style={{ maxWidth: '840px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {faqs.map((faq) => {
              const isOpen = openFaqId === faq.id;

              return (
                <div
                  key={faq.id}
                  className="glass-card"
                  style={{
                    padding: '0',
                    borderRadius: 'var(--radius-lg)',
                    border: isOpen ? '1px solid #00d5f5' : '1px solid rgba(255, 255, 255, 0.08)',
                    boxShadow: isOpen ? '0 0 25px rgba(0, 213, 245, 0.2)' : 'none',
                    transition: 'all 0.25s ease',
                    overflow: 'hidden'
                  }}
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(faq.id)}
                    aria-expanded={isOpen}
                    style={{
                      width: '100%',
                      padding: '24px 28px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '16px',
                      textAlign: 'left',
                      cursor: 'pointer',
                      background: isOpen ? 'rgba(0, 213, 245, 0.06)' : 'transparent'
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.15rem',
                        fontWeight: 800,
                        color: isOpen ? '#00d5f5' : '#ffffff',
                        letterSpacing: '-0.01em'
                      }}
                    >
                      {faq.question}
                    </span>

                    <span
                      style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '50%',
                        background: isOpen ? '#00d5f5' : 'rgba(255, 255, 255, 0.05)',
                        color: isOpen ? '#06152d' : '#ffffff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        transition: 'all 0.2s ease'
                      }}
                    >
                      {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                    </span>
                  </button>

                  {isOpen && (
                    <div
                      style={{
                        padding: '0 28px 28px 28px',
                        fontSize: '1rem',
                        color: '#cbd5e1',
                        lineHeight: 1.7,
                        borderTop: '1px solid rgba(0, 213, 245, 0.15)',
                        paddingTop: '20px'
                      }}
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Still have questions card */}
          <div
            style={{
              marginTop: '60px',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '16px'
            }}
          >
            <p style={{ color: '#94a3b8', fontSize: '1rem' }}>
              Have another question about Borrowed Life or campus collaborations?
            </p>
            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center' }}>
              <Link to="/contact" className="btn btn-primary">
                <span>TALK TO OUR TEAM</span>
                <ArrowRight size={16} />
              </Link>
              <SocialLinks variant="pill" showLabels={true} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
