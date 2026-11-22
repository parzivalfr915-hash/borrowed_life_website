import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Camera, Gamepad2, Headphones, Mountain, Trophy, BookOpen, ArrowRight, ThumbsUp, Check } from 'lucide-react';
import SafeImage from './SafeImage';

const options = [
  {
    id: 'camera',
    label: 'CAMERA',
    icon: Camera,
    message: 'Create, capture, and return. Your next project deserves better gear.',
    subtext: 'From college fests to portfolio shoots, access full-frame cinematography without five-figure gear expenses.',
    scenario: 'COLLEGE FEST & SHORT FILMS',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80',
    itemExample: 'Sony Alpha 4K Cinema Kit + 24-70mm Lens',
    tag: 'Creator Category'
  },
  {
    id: 'ps5',
    label: 'PS5',
    icon: Gamepad2,
    message: 'Game night without the long-term commitment.',
    subtext: 'Host the ultimate weekend FIFA, Mortal Kombat, or Spider-Man session with dual controllers ready to plug and play.',
    scenario: 'WEEKEND HOSTEL TOURNAMENTS',
    image: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=800&q=80',
    itemExample: 'PlayStation 5 Console + 2 DualSense Controllers',
    tag: 'Tech & Gaming'
  },
  {
    id: 'headphones',
    label: 'HEADPHONES',
    icon: Headphones,
    message: 'Your focus deserves an upgrade.',
    subtext: 'Block hostel noise and enter uninterrupted flow state during exam weeks, coding sprints, and editing marathons.',
    scenario: 'DEEP STUDY & EDITING SPRINTS',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
    itemExample: 'Sony WH-1000XM5 Noise-Cancelling Headphones',
    tag: 'Focus Essentials'
  },
  {
    id: 'trek',
    label: 'TREK GEAR',
    icon: Mountain,
    message: 'Your next adventure is calling.',
    subtext: 'Climb Kudremukh, Tadiandamol, or camp in Sakleshpur without owning 60L rucksacks that gather dust all year.',
    scenario: 'WESTERN GHATS WEEKEND GETAWAYS',
    image: 'https://images.unsplash.com/photo-1510312305653-8ed496efae75?auto=format&fit=crop&w=800&q=80',
    itemExample: '60L Expedition Rucksack + 2-Person Dome Tent',
    tag: 'Outdoors & Travel'
  },
  {
    id: 'sports',
    label: 'SPORTS EQUIPMENT',
    icon: Trophy,
    message: 'Ready for the next game?',
    subtext: 'Turf match under the lights or an impromptu basketball showdown—grab game-grade equipment whenever you want to play.',
    scenario: 'EVENING TURF & COURT BATTLES',
    image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=800&q=80',
    itemExample: 'Yonex Pro Badminton Kit / Spalding Basketball',
    tag: 'Active Campus'
  },
  {
    id: 'books',
    label: 'BOOKS',
    icon: BookOpen,
    message: 'Read what you need, without collecting everything.',
    subtext: 'Access expensive reference tomes, competitive exam preps (CAT/GATE/GRE), and semester materials hassle-free.',
    scenario: 'SEMESTER CRAM & COMPETITIVE PREP',
    image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=800&q=80',
    itemExample: 'Competitive Exam Compendium & Core References',
    tag: 'Study Essentials'
  }
];

export default function InteractiveBorrower() {
  const [selectedId, setSelectedId] = useState('camera');
  const [votedItems, setVotedItems] = useState({});

  const activeOption = options.find((opt) => opt.id === selectedId) || options[0];

  const handleVote = (id) => {
    setVotedItems((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <div className="interactive-borrower-wrapper">
      {/* 6 Selector Tabs */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '12px',
          justifyContent: 'center',
          marginBottom: '36px'
        }}
        role="tablist"
        aria-label="What would you borrow options"
      >
        {options.map((opt) => {
          const Icon = opt.icon;
          const isSelected = opt.id === selectedId;

          return (
            <button
              key={opt.id}
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedId(opt.id)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                padding: '14px 24px',
                borderRadius: '9999px',
                fontFamily: 'var(--font-heading)',
                fontSize: '0.88rem',
                fontWeight: 700,
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
                transition: 'all 0.25s ease',
                cursor: 'pointer',
                backgroundColor: isSelected ? '#00d5f5' : 'rgba(10, 28, 56, 0.7)',
                color: isSelected ? '#06152d' : '#e2e8f0',
                border: isSelected ? '1px solid #00d5f5' : '1px solid rgba(0, 213, 245, 0.2)',
                boxShadow: isSelected ? '0 0 25px rgba(0, 213, 245, 0.5)' : 'none',
                transform: isSelected ? 'scale(1.04)' : 'scale(1)'
              }}
            >
              <Icon size={18} strokeWidth={isSelected ? 2.5 : 2} />
              <span>{opt.label}</span>
            </button>
          );
        })}
      </div>

      {/* Dynamic Display Panel */}
      <div
        className="glass-card"
        style={{
          maxWidth: '1060px',
          margin: '0 auto',
          padding: '0',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          alignItems: 'stretch',
          border: '1px solid rgba(0, 213, 245, 0.35)',
          boxShadow: '0 0 40px rgba(0, 213, 245, 0.15)',
          borderRadius: 'var(--radius-xl)',
          overflow: 'hidden'
        }}
      >
        {/* Left Visual Area */}
        <div
          style={{
            position: 'relative',
            minHeight: '360px',
            overflow: 'hidden',
            backgroundColor: '#0a1d3b'
          }}
        >
          <SafeImage
            key={activeOption.image}
            src={activeOption.image}
            alt={activeOption.itemExample}
            category={activeOption.id}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transition: 'transform 0.6s ease'
            }}
          />

          {/* Cyan Gradient Overlay */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(180deg, rgba(6, 21, 45, 0.2) 0%, rgba(6, 21, 45, 0.85) 100%)'
            }}
          />

          {/* Badges on image */}
          <div
            style={{
              position: 'absolute',
              top: '20px',
              left: '20px',
              display: 'flex',
              gap: '8px'
            }}
          >
            <span
              style={{
                padding: '6px 12px',
                borderRadius: '9999px',
                fontSize: '0.72rem',
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                background: 'rgba(6, 21, 45, 0.85)',
                color: '#00d5f5',
                border: '1px solid rgba(0, 213, 245, 0.4)',
                backdropFilter: 'blur(8px)'
              }}
            >
              {activeOption.tag}
            </span>
          </div>

          <div
            style={{
              position: 'absolute',
              bottom: '20px',
              left: '20px',
              right: '20px'
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: '#00d5f5',
                display: 'block',
                marginBottom: '4px'
              }}
            >
              CAMPUS SCENARIO
            </span>
            <h4
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.2rem',
                color: '#ffffff',
                fontWeight: 700
              }}
            >
              {activeOption.scenario}
            </h4>
          </div>
        </div>

        {/* Right Content Area */}
        <div
          style={{
            padding: '40px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            backgroundColor: 'rgba(10, 28, 56, 0.95)'
          }}
        >
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#00d5f5' }} />
            <span style={{ fontFamily: 'var(--font-heading)', fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#00d5f5' }}>
              BORROWED LIFE PERSPECTIVE
            </span>
          </div>

          {/* Dynamic Playful Message */}
          <h3
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.6rem, 2.5vw, 2.2rem)',
              lineHeight: 1.2,
              fontWeight: 800,
              color: '#ffffff',
              marginBottom: '16px'
            }}
          >
            "{activeOption.message}"
          </h3>

          <p style={{ fontSize: '1rem', color: '#94a3b8', lineHeight: 1.6, marginBottom: '24px' }}>
            {activeOption.subtext}
          </p>

          <div
            style={{
              padding: '16px',
              borderRadius: 'var(--radius-md)',
              background: 'rgba(0, 213, 245, 0.06)',
              border: '1px solid rgba(0, 213, 245, 0.2)',
              marginBottom: '32px'
            }}
          >
            <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: '#00d5f5', fontWeight: 700, marginBottom: '4px' }}>
              CONCEPT KIT EXAMPLE
            </div>
            <div style={{ fontSize: '0.95rem', fontWeight: 600, color: '#ffffff' }}>
              {activeOption.itemExample}
            </div>
          </div>

          {/* Action Row */}
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '16px' }}>
            <button
              type="button"
              onClick={() => handleVote(activeOption.id)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '12px 20px',
                borderRadius: '9999px',
                fontFamily: 'var(--font-heading)',
                fontSize: '0.85rem',
                fontWeight: 700,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                backgroundColor: votedItems[activeOption.id] ? '#00d5f5' : 'rgba(255, 255, 255, 0.08)',
                color: votedItems[activeOption.id] ? '#06152d' : '#ffffff',
                border: '1px solid rgba(0, 213, 245, 0.3)'
              }}
            >
              {votedItems[activeOption.id] ? <Check size={16} /> : <ThumbsUp size={16} />}
              <span>{votedItems[activeOption.id] ? "VOTED FOR PILOT!" : "I'D BORROW THIS"}</span>
            </button>

            <Link
              to={`/contact?type=suggest&item=${encodeURIComponent(activeOption.label)}`}
              className="btn btn-primary btn-sm"
              style={{ padding: '12px 22px' }}
            >
              <span>SUGGEST IN PILOT</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
