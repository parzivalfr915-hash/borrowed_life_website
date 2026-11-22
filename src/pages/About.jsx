import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, 
  Target, 
  Eye, 
  Heart, 
  Users, 
  RefreshCw, 
  Zap, 
  MapPin, 
  ArrowRight, 
  Compass, 
  Film, 
  Gamepad2, 
  BookOpen 
} from 'lucide-react';
import ConceptBadge from '../components/ConceptBadge';
import SocialLinks from '../components/SocialLinks';
import SafeImage from '../components/SafeImage';

export default function About() {
  const lifecycleTimeline = [
    {
      phase: '01 / FRESHERS & ORIENTATION',
      title: 'Joining Campus & Discovering Passions',
      desc: 'You arrive at campus eager to join the photography society, filmmaking club, or football squad—without having to ask your parents for ₹80,000 in specialized gear.',
      icon: Film,
      gear: 'Creator gear & starter kits'
    },
    {
      phase: '02 / FEST SEASON & CAPSTONES',
      title: 'High-Stakes Campus Projects',
      desc: 'Annual fest promos, short film submissions, and technical presentations require pro-grade 4K cameras, lapel mics, and studio lighting for exactly 72 hours.',
      icon: Sparkles,
      gear: 'Cinematography & Audio kits'
    },
    {
      phase: '03 / MID-TERM WESTERN GHATS ESCAPES',
      title: 'Weekend Treks with Friends',
      desc: 'Quick weekend getaways to Kudremukh, Sakleshpur, or Gokarna call for 60L backpacks and waterproof tents—items nobody wants storing in a cramped hostel room all year.',
      icon: Compass,
      gear: 'Expedition rucksacks & tents'
    },
    {
      phase: '04 / POST-EXAM CELEBRATIONS',
      title: 'Hostel Game Nights & Unwinding',
      desc: 'The stressful exam season is over. Time for a 48-hour PS5 FIFA or Mortal Kombat tournament with hostel mates before everyone heads home.',
      icon: Gamepad2,
      gear: 'PlayStation 5 & Co-op controllers'
    },
    {
      phase: '05 / PLACEMENT & COMPETITIVE EXAMS',
      title: 'Deep Focus & Career Sprints',
      desc: 'Preparing for CAT, GATE, or GRE demands expensive reference compendiums and noise-cancelling headphones for deep focus in college reading rooms.',
      icon: BookOpen,
      gear: 'Prep compendiums & ANC headphones'
    }
  ];

  return (
    <div className="about-page">
      <ConceptBadge variant="banner" text="PROJECT STORY — DESIGNED FOR BENGALURU COLLEGE STUDENTS" />

      {/* Hero Section */}
      <section 
        style={{
          position: 'relative',
          paddingTop: '80px',
          paddingBottom: '100px',
          overflow: 'hidden'
        }}
      >
        <div 
          style={{
            position: 'absolute',
            top: 0,
            right: '10%',
            width: '500px',
            height: '500px',
            background: 'radial-gradient(circle, rgba(0, 213, 245, 0.12) 0%, transparent 70%)',
            filter: 'blur(50px)',
            pointerEvents: 'none'
          }}
        />

        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ maxWidth: '840px', margin: '0 auto', textAlign: 'center' }}>
            <span className="pill-badge" style={{ marginBottom: '24px' }}>
              <span className="pill-dot" />
              THE BORROWED LIFE MANIFESTO
            </span>

            {/* Exact Required Hero Headline */}
            <h1
              className="font-display"
              style={{
                fontSize: 'clamp(2.8rem, 6vw, 4.8rem)',
                fontWeight: 900,
                letterSpacing: '-0.03em',
                lineHeight: 1.05,
                textTransform: 'uppercase',
                marginBottom: '28px',
                color: '#ffffff'
              }}
            >
              A DIFFERENT WAY
              <br />
              TO EXPERIENCE <span className="text-cyan cyan-underline">STUDENT LIFE.</span>
            </h1>

            <p style={{ fontSize: 'clamp(1.1rem, 2vw, 1.25rem)', color: '#94a3b8', lineHeight: 1.7 }}>
              Why should student ambitions be bounded by what's permanently in your closet? We believe access beats ownership every single time.
            </p>
          </div>
        </div>
      </section>

      {/* Community Banner Display */}
      <section style={{ marginBottom: '80px' }}>
        <div className="container">
          <div
            style={{
              position: 'relative',
              borderRadius: 'var(--radius-xl)',
              overflow: 'hidden',
              border: '1px solid rgba(0, 213, 245, 0.3)',
              boxShadow: '0 0 50px rgba(0, 213, 245, 0.2)'
            }}
          >
            <SafeImage
              src="/assets/community-banner.png"
              alt="Borrowed Life Student Community Banner"
              category="campus"
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />
          </div>
        </div>
      </section>

      {/* Editorial Story Section */}
      <section className="section-py" style={{ backgroundColor: '#040d1c', position: 'relative' }}>
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '60px',
              alignItems: 'center'
            }}
          >
            {/* Story Text */}
            <div>
              <span className="section-eyebrow">
                <Heart size={16} />
                THE ORIGIN STORY
              </span>

              <h2 className="section-title" style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)', marginBottom: '24px' }}>
                EXPERIENCES OVER <span className="text-cyan">POSSESSIONS.</span>
              </h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', fontSize: '1.05rem', color: '#cbd5e1', lineHeight: 1.7 }}>
                <p>
                  Student life is full of things we want to try, things we need, and experiences we don't want to miss.
                </p>

                <p style={{ color: '#00d5f5', fontWeight: 600, fontSize: '1.2rem', fontFamily: 'var(--font-heading)' }}>
                  "But not everything needs to be purchased."
                </p>

                <p>
                  Borrowed Life was created around a simple idea: make access easier for students by creating a community and platform where useful items can be borrowed, shared, or accessed when needed.
                </p>

                <p>
                  Whether it's creating something, travelling, gaming, studying, or trying something new, we believe students should have more opportunities without the pressure of owning everything.
                </p>
              </div>

              <div style={{ marginTop: '36px' }}>
                <Link to="/explore" className="btn btn-primary">
                  <span>DISCOVER CONCEPT CATEGORIES</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            {/* Visual Collage Card */}
            <div
              className="glass-card"
              style={{
                padding: '36px',
                borderRadius: 'var(--radius-xl)',
                border: '1px solid rgba(0, 213, 245, 0.35)',
                boxShadow: '0 0 40px rgba(0, 213, 245, 0.15)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#00d5f5' }} />
                <span style={{ fontFamily: 'var(--font-heading)', fontSize: '0.85rem', fontWeight: 700, color: '#00d5f5', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                  CAMPUS SHARING REALITY
                </span>
              </div>

              <h3 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#ffffff', marginBottom: '16px' }}>
                The Bengaluru Campus Dilemma
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', color: '#94a3b8', fontSize: '0.95rem', lineHeight: 1.6 }}>
                <div style={{ display: 'flex', gap: '12px' }}>
                  <span style={{ color: '#00d5f5', fontWeight: 700 }}>•</span>
                  <span><strong>Small Dorms & PG Rooms:</strong> Storing backpacks, camera bags, and gear takes up valuable living space.</span>
                </div>
                <div style={{ display: 'flex', gap: '12px' }}>
                  <span style={{ color: '#00d5f5', fontWeight: 700 }}>•</span>
                  <span><strong>Short-Term Use Cases:</strong> 85% of specialized items are used less than 4 times a year.</span>
                </div>
                <div style={{ display: 'flex', gap: '12px' }}>
                  <span style={{ color: '#00d5f5', fontWeight: 700 }}>•</span>
                  <span><strong>Student Budgets:</strong> Spending ₹60,000+ on gear cuts deep into semester living expenses.</span>
                </div>
              </div>

              <div
                style={{
                  marginTop: '28px',
                  padding: '20px',
                  borderRadius: 'var(--radius-md)',
                  background: 'rgba(0, 213, 245, 0.08)',
                  border: '1px solid rgba(0, 213, 245, 0.25)'
                }}
              >
                <div style={{ fontSize: '0.8rem', color: '#00d5f5', fontWeight: 700, textTransform: 'uppercase', marginBottom: '4px' }}>
                  THE BORROWED LIFE ANSWER
                </div>
                <div style={{ fontSize: '1.05rem', color: '#ffffff', fontWeight: 700 }}>
                  A peer-backed campus sharing hub that makes high-grade gear accessible for days at a time.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="section-py" style={{ position: 'relative' }}>
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '32px'
            }}
          >
            {/* Mission Card */}
            <div
              className="glass-card"
              style={{
                padding: '48px 36px',
                borderLeft: '4px solid #00d5f5'
              }}
            >
              <div 
                style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: 'var(--radius-md)',
                  background: 'rgba(0, 213, 245, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#00d5f5',
                  marginBottom: '24px'
                }}
              >
                <Target size={28} />
              </div>

              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: '#00d5f5', fontWeight: 700, letterSpacing: '0.1em' }}>
                OUR MISSION
              </span>

              {/* Exact Required Mission Statement */}
              <h3 
                style={{ 
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.6rem, 2.8vw, 2.2rem)', 
                  fontWeight: 800, 
                  color: '#ffffff', 
                  marginTop: '12px', 
                  marginBottom: '16px',
                  lineHeight: 1.15
                }}
              >
                MAKE EXPERIENCES MORE ACCESSIBLE TO STUDENTS.
              </h3>

              <p style={{ fontSize: '1rem', color: '#94a3b8', lineHeight: 1.6 }}>
                Democratizing access to creative equipment, gaming, adventure gear, and academic essentials so that every student can participate, build, and explore freely.
              </p>
            </div>

            {/* Vision Card */}
            <div
              className="glass-card"
              style={{
                padding: '48px 36px',
                borderLeft: '4px solid #00d5f5'
              }}
            >
              <div 
                style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: 'var(--radius-md)',
                  background: 'rgba(0, 213, 245, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#00d5f5',
                  marginBottom: '24px'
                }}
              >
                <Eye size={28} />
              </div>

              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: '#00d5f5', fontWeight: 700, letterSpacing: '0.1em' }}>
                OUR VISION
              </span>

              {/* Exact Required Vision Statement */}
              <h3 
                style={{ 
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.6rem, 2.8vw, 2.2rem)', 
                  fontWeight: 800, 
                  color: '#ffffff', 
                  marginTop: '12px', 
                  marginBottom: '16px',
                  lineHeight: 1.15
                }}
              >
                A CAMPUS CULTURE WHERE ACCESS, SHARING, AND SMARTER CONSUMPTION BECOME THE NORM.
              </h3>

              <p style={{ fontSize: '1rem', color: '#94a3b8', lineHeight: 1.6 }}>
                Transforming colleges from isolated consumers into interconnected, sustainable communities where equipment moves fluidly between peers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="section-py" style={{ backgroundColor: '#040d1c', position: 'relative' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">
              <Sparkles size={16} />
              WHAT DRIVES US
            </span>
            <h2 className="section-title">
              OUR CORE <span className="text-cyan">VALUES</span>
            </h2>
            <p className="section-description">
              The foundational pillars guiding the design and community rules of Borrowed Life.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '32px'
            }}
          >
            {/* Value 1: ACCESSIBILITY */}
            <div className="glass-card" style={{ padding: '36px' }}>
              <div style={{ color: '#00d5f5', marginBottom: '20px' }}>
                <Zap size={32} />
              </div>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: '#00d5f5', fontWeight: 700 }}>
                VALUE 01
              </span>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#ffffff', margin: '8px 0 12px 0' }}>
                ACCESSIBILITY
              </h3>
              <p style={{ color: '#00d5f5', fontWeight: 600, fontSize: '0.95rem', marginBottom: '12px' }}>
                Making experiences easier to access.
              </p>
              <p style={{ fontSize: '0.95rem', color: '#94a3b8', lineHeight: 1.6 }}>
                Removing financial and logistical hurdles so any student with curiosity or creative ambition can get their hands on great gear.
              </p>
            </div>

            {/* Value 2: COMMUNITY */}
            <div className="glass-card" style={{ padding: '36px' }}>
              <div style={{ color: '#00d5f5', marginBottom: '20px' }}>
                <Users size={32} />
              </div>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: '#00d5f5', fontWeight: 700 }}>
                VALUE 02
              </span>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#ffffff', margin: '8px 0 12px 0' }}>
                COMMUNITY
              </h3>
              <p style={{ color: '#00d5f5', fontWeight: 600, fontSize: '0.95rem', marginBottom: '12px' }}>
                Students helping students.
              </p>
              <p style={{ fontSize: '0.95rem', color: '#94a3b8', lineHeight: 1.6 }}>
                Cultivating mutual respect and peer responsibility across Bengaluru universities. We treat borrowed gear with campus pride and care.
              </p>
            </div>

            {/* Value 3: SMARTER CONSUMPTION */}
            <div className="glass-card" style={{ padding: '36px' }}>
              <div style={{ color: '#00d5f5', marginBottom: '20px' }}>
                <RefreshCw size={32} />
              </div>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: '#00d5f5', fontWeight: 700 }}>
                VALUE 03
              </span>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#ffffff', margin: '8px 0 12px 0' }}>
                SMARTER CONSUMPTION
              </h3>
              <p style={{ color: '#00d5f5', fontWeight: 600, fontSize: '0.95rem', marginBottom: '12px' }}>
                Making better use of things we already have.
              </p>
              <p style={{ fontSize: '0.95rem', color: '#94a3b8', lineHeight: 1.6 }}>
                Why produce 100 unused cameras when 5 can power an entire department? We embrace the circular sharing economy for a greener campus.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Student Lifecycle Timeline */}
      <section className="section-py" style={{ position: 'relative' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">
              <Compass size={16} />
              THE STUDENT JOURNEY
            </span>
            <h2 className="section-title">
              MOMENTS THAT <span className="text-cyan">DEFINE COLLEGE</span>
            </h2>
            <p className="section-description">
              How Borrowed Life accompanies students through every phase of university life.
            </p>
          </div>

          <div style={{ maxWidth: '860px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {lifecycleTimeline.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.phase}
                  className="glass-card"
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '24px',
                    padding: '28px',
                    borderLeft: '4px solid #00d5f5'
                  }}
                >
                  <div
                    style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: 'var(--radius-md)',
                      background: 'rgba(0, 213, 245, 0.1)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#00d5f5',
                      flexShrink: 0
                    }}
                  >
                    <Icon size={22} />
                  </div>

                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', marginBottom: '6px' }}>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: '#00d5f5', fontWeight: 700, letterSpacing: '0.08em' }}>
                        {item.phase}
                      </span>
                      <span style={{ fontSize: '0.75rem', color: '#94a3b8', background: 'rgba(255, 255, 255, 0.05)', padding: '2px 8px', borderRadius: '4px' }}>
                        {item.gear}
                      </span>
                    </div>

                    <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#ffffff', marginBottom: '8px' }}>
                      {item.title}
                    </h3>

                    <p style={{ fontSize: '0.95rem', color: '#94a3b8', lineHeight: 1.6 }}>
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Assignment Disclosure & Vision Card */}
      <section style={{ paddingBottom: '100px' }}>
        <div className="container">
          <div
            className="glass-card"
            style={{
              padding: '48px',
              textAlign: 'center',
              backgroundColor: 'rgba(6, 21, 45, 0.95)',
              border: '1px solid rgba(0, 213, 245, 0.4)',
              boxShadow: '0 0 50px rgba(0, 213, 245, 0.2)'
            }}
          >
            <span className="pill-badge" style={{ marginBottom: '16px' }}>
              <span className="pill-dot" />
              COLLEGE DIGITAL MARKETING PROJECT
            </span>

            <h3 style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', fontWeight: 800, color: '#ffffff', marginBottom: '16px' }}>
              Help Us Shape the Bengaluru Campus Pilot.
            </h3>

            <p style={{ maxWidth: '680px', margin: '0 auto 32px auto', color: '#94a3b8', fontSize: '1.05rem', lineHeight: 1.6 }}>
              Borrowed Life is currently in design and demand-validation phase for our university digital marketing assignment. Your suggestions and feedback directly inform the real-world gear we evaluate for pilot deployment.
            </p>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
              <Link to="/contact?type=suggest" className="btn btn-primary">
                <span>SUGGEST AN ITEM FOR PILOT</span>
                <ArrowRight size={16} />
              </Link>
              <Link to="/how-it-works" className="btn btn-secondary">
                <span>SEE HOW IT WORKS</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
