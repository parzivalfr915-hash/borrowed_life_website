import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { 
  Mail, 
  MapPin, 
  Send, 
  Copy, 
  Check, 
  ExternalLink, 
  Sparkles, 
  Info, 
  MessageSquare, 
  Building2, 
  User, 
  AtSign 
} from 'lucide-react';
import ConceptBadge from '../components/ConceptBadge';
import SocialLinks, { INSTAGRAM_URL, FACEBOOK_URL } from '../components/SocialLinks';

const ENQUIRY_TYPES = [
  'I want to borrow something',
  'I want to suggest an item',
  'I am interested in lending',
  'I want to collaborate',
  'General enquiry'
];

export default function Contact() {
  const [searchParams] = useSearchParams();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    college: '',
    enquiryType: 'I want to suggest an item',
    message: ''
  });

  const [statusModal, setStatusModal] = useState(null); // { type: 'mailto', formattedBody: '' }
  const [copied, setCopied] = useState(false);
  const [errors, setErrors] = useState({});

  // Auto-populate from URL query params (e.g. ?type=suggest&item=Sony%20Alpha)
  useEffect(() => {
    const typeParam = searchParams.get('type');
    const itemParam = searchParams.get('item');

    let initialType = formData.enquiryType;
    if (typeParam === 'suggest') {
      initialType = 'I want to suggest an item';
    } else if (typeParam === 'borrow') {
      initialType = 'I want to borrow something';
    } else if (typeParam === 'lend') {
      initialType = 'I am interested in lending';
    } else if (typeParam === 'collab') {
      initialType = 'I want to collaborate';
    }

    let initialMessage = formData.message;
    if (itemParam) {
      initialMessage = `Hi Borrowed Life team,\n\nI would love to see this item available on campus: ${itemParam}.\n\nHere are some details on when and why students need this:`;
    }

    setFormData((prev) => ({
      ...prev,
      enquiryType: initialType,
      message: initialMessage || prev.message
    }));
  }, [searchParams]);

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Please enter your name';
    if (!formData.email.trim() || !formData.email.includes('@')) errs.email = 'Please enter a valid email address';
    if (!formData.college.trim()) errs.college = 'Please enter your college / university';
    if (!formData.message.trim()) errs.message = 'Please enter your message or suggestion';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const subject = `[Borrowed Life Enquiry] ${formData.enquiryType} - ${formData.name} (${formData.college})`;
    const body = `Name: ${formData.name}
Email: ${formData.email}
College / University: ${formData.college}
Enquiry Type: ${formData.enquiryType}

Message:
${formData.message}

---
Sent via Borrowed Life Campus Portal`;

    // Mailto URL
    const mailtoUrl = `mailto:borrowedlife.blr@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    // Open user's email client
    window.location.href = mailtoUrl;

    // Show honest transparent modal explaining mailto was opened and offering copy option
    setStatusModal({
      subject,
      body,
      recipient: 'borrowedlife.blr@gmail.com'
    });
  };

  const handleCopy = () => {
    if (statusModal) {
      const fullText = `To: ${statusModal.recipient}\nSubject: ${statusModal.subject}\n\n${statusModal.body}`;
      navigator.clipboard.writeText(fullText);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    }
  };

  return (
    <div className="contact-page">
      <ConceptBadge variant="banner" text="DIRECT ENQUIRY — BENGALURU CAMPUS COLLABORATION" />

      {/* Hero Section */}
      <section 
        style={{
          position: 'relative',
          paddingTop: '80px',
          paddingBottom: '60px',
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
            CONNECT WITH BORROWED LIFE
          </span>

          {/* Exact Required Headline */}
          <h1
            className="font-display"
            style={{
              fontSize: 'clamp(2.8rem, 6vw, 4.8rem)',
              fontWeight: 900,
              letterSpacing: '-0.03em',
              lineHeight: 1.05,
              textTransform: 'uppercase',
              marginBottom: '24px',
              color: '#ffffff'
            }}
          >
            LET'S BUILD A CAMPUS
            <br />
            <span className="text-cyan cyan-underline">THAT SHARES.</span>
          </h1>

          {/* Exact Required Supporting Copy */}
          <p
            style={{
              fontSize: 'clamp(1.1rem, 2vw, 1.25rem)',
              color: '#cbd5e1',
              maxWidth: '680px',
              margin: '0 auto',
              lineHeight: 1.6
            }}
          >
            Have an idea? Want to suggest something you'd borrow? Interested in joining the community?
          </p>
        </div>
      </section>

      {/* Form & Contact Details Grid */}
      <section className="section-py" style={{ backgroundColor: '#040d1c', position: 'relative' }}>
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '48px',
              alignItems: 'start'
            }}
          >
            {/* Left Column: Direct Info Cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
              <div>
                <span className="section-eyebrow">
                  <Mail size={16} />
                  DIRECT CHANNELS
                </span>
                <h2 style={{ fontSize: '2.2rem', fontWeight: 800, color: '#ffffff', marginBottom: '16px' }}>
                  Get In Touch Directly
                </h2>
                <p style={{ color: '#94a3b8', lineHeight: 1.6, marginBottom: '24px' }}>
                  We are actively building relationships with student clubs, college societies, and independent creators across Bengaluru.
                </p>
              </div>

              {/* Direct Email Card */}
              <div 
                className="glass-card"
                style={{
                  padding: '28px',
                  borderLeft: '4px solid #00d5f5',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '20px'
                }}
              >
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
                    flexShrink: 0
                  }}
                >
                  <Mail size={22} />
                </div>
                <div>
                  <div style={{ fontSize: '0.78rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 700 }}>
                    OFFICIAL INBOX
                  </div>
                  <a
                    href="mailto:borrowedlife.blr@gmail.com"
                    style={{
                      fontSize: '1.1rem',
                      fontWeight: 700,
                      color: '#ffffff',
                      textDecoration: 'none',
                      transition: 'color 0.2s ease'
                    }}
                    onMouseEnter={(e) => (e.target.style.color = '#00d5f5')}
                    onMouseLeave={(e) => (e.target.style.color = '#ffffff')}
                  >
                    borrowedlife.blr@gmail.com
                  </a>
                </div>
              </div>

              {/* Location Card */}
              <div 
                className="glass-card"
                style={{
                  padding: '28px',
                  borderLeft: '4px solid #00d5f5',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '20px'
                }}
              >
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
                    flexShrink: 0
                  }}
                >
                  <MapPin size={22} />
                </div>
                <div>
                  <div style={{ fontSize: '0.78rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 700 }}>
                    CAMPUS FOCUS
                  </div>
                  <div style={{ fontSize: '1.1rem', fontWeight: 700, color: '#ffffff' }}>
                    Bengaluru, Karnataka, India
                  </div>
                  <div style={{ fontSize: '0.85rem', color: '#94a3b8', marginTop: '4px' }}>
                    Focusing on Christ, PES, RV, Jain, St. Joseph's, BMS & city colleges
                  </div>
                </div>
              </div>

              {/* Social Channels Card */}
              <div 
                className="glass-card"
                style={{
                  padding: '28px',
                  borderLeft: '4px solid #00d5f5'
                }}
              >
                <div style={{ fontSize: '0.78rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 700, marginBottom: '12px' }}>
                  COMMUNITY & UPDATES
                </div>
                <p style={{ fontSize: '0.9rem', color: '#cbd5e1', lineHeight: 1.5, marginBottom: '18px' }}>
                  Follow our live student polls, concept reveals, and launch updates on Instagram and Facebook:
                </p>
                <SocialLinks variant="pill" showLabels={true} />
              </div>

              {/* Assignment Notice Card */}
              <div
                style={{
                  padding: '20px',
                  borderRadius: 'var(--radius-md)',
                  background: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '12px'
                }}
              >
                <Info size={20} color="#00d5f5" style={{ flexShrink: 0, marginTop: '2px' }} />
                <span style={{ fontSize: '0.82rem', color: '#94a3b8', lineHeight: 1.6 }}>
                  <strong>Transparency:</strong> Because this website is developed for an academic assignment, form submissions open your native email client to send directly to our team without fake database confirmations.
                </span>
              </div>
            </div>

            {/* Right Column: Required Enquiry Form */}
            <div
              className="glass-card"
              style={{
                padding: '40px',
                borderRadius: 'var(--radius-xl)',
                border: '1px solid rgba(0, 213, 245, 0.35)',
                boxShadow: '0 0 40px rgba(0, 213, 245, 0.15)'
              }}
            >
              <div style={{ marginBottom: '28px' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: '#00d5f5', fontWeight: 700, letterSpacing: '0.08em' }}>
                  STUDENT ENQUIRY FORM
                </span>
                <h3 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#ffffff', marginTop: '6px' }}>
                  Send a Concept Message
                </h3>
              </div>

              <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
                {/* Name */}
                <div>
                  <label 
                    htmlFor="name" 
                    style={{ 
                      display: 'block', 
                      fontSize: '0.85rem', 
                      fontWeight: 700, 
                      letterSpacing: '0.04em', 
                      textTransform: 'uppercase', 
                      color: '#ffffff', 
                      marginBottom: '8px' 
                    }}
                  >
                    Your Name *
                  </label>
                  <div style={{ position: 'relative' }}>
                    <input
                      id="name"
                      type="text"
                      placeholder="e.g. Aryan Sharma"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      style={{
                        width: '100%',
                        padding: '14px 18px',
                        borderRadius: 'var(--radius-md)',
                        background: 'rgba(255, 255, 255, 0.05)',
                        border: errors.name ? '1px solid #ef4444' : '1px solid rgba(0, 213, 245, 0.25)',
                        color: '#ffffff',
                        fontSize: '0.95rem',
                        outline: 'none',
                        fontFamily: 'var(--font-body)'
                      }}
                    />
                  </div>
                  {errors.name && <span style={{ color: '#ef4444', fontSize: '0.78rem', marginTop: '4px', display: 'block' }}>{errors.name}</span>}
                </div>

                {/* Email */}
                <div>
                  <label 
                    htmlFor="email" 
                    style={{ 
                      display: 'block', 
                      fontSize: '0.85rem', 
                      fontWeight: 700, 
                      letterSpacing: '0.04em', 
                      textTransform: 'uppercase', 
                      color: '#ffffff', 
                      marginBottom: '8px' 
                    }}
                  >
                    Your College Email *
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder="e.g. student@college.edu or gmail"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '14px 18px',
                      borderRadius: 'var(--radius-md)',
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: errors.email ? '1px solid #ef4444' : '1px solid rgba(0, 213, 245, 0.25)',
                      color: '#ffffff',
                      fontSize: '0.95rem',
                      outline: 'none',
                      fontFamily: 'var(--font-body)'
                    }}
                  />
                  {errors.email && <span style={{ color: '#ef4444', fontSize: '0.78rem', marginTop: '4px', display: 'block' }}>{errors.email}</span>}
                </div>

                {/* College */}
                <div>
                  <label 
                    htmlFor="college" 
                    style={{ 
                      display: 'block', 
                      fontSize: '0.85rem', 
                      fontWeight: 700, 
                      letterSpacing: '0.04em', 
                      textTransform: 'uppercase', 
                      color: '#ffffff', 
                      marginBottom: '8px' 
                    }}
                  >
                    College / University in Bengaluru *
                  </label>
                  <input
                    id="college"
                    type="text"
                    placeholder="e.g. Christ University, PES University, RVCE, St. Joseph's"
                    value={formData.college}
                    onChange={(e) => setFormData({ ...formData, college: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '14px 18px',
                      borderRadius: 'var(--radius-md)',
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: errors.college ? '1px solid #ef4444' : '1px solid rgba(0, 213, 245, 0.25)',
                      color: '#ffffff',
                      fontSize: '0.95rem',
                      outline: 'none',
                      fontFamily: 'var(--font-body)'
                    }}
                  />
                  {errors.college && <span style={{ color: '#ef4444', fontSize: '0.78rem', marginTop: '4px', display: 'block' }}>{errors.college}</span>}
                </div>

                {/* Enquiry Type Dropdown */}
                <div>
                  <label 
                    htmlFor="enquiryType" 
                    style={{ 
                      display: 'block', 
                      fontSize: '0.85rem', 
                      fontWeight: 700, 
                      letterSpacing: '0.04em', 
                      textTransform: 'uppercase', 
                      color: '#ffffff', 
                      marginBottom: '8px' 
                    }}
                  >
                    Enquiry Type *
                  </label>
                  <select
                    id="enquiryType"
                    value={formData.enquiryType}
                    onChange={(e) => setFormData({ ...formData, enquiryType: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '14px 18px',
                      borderRadius: 'var(--radius-md)',
                      background: '#0a1f3d',
                      border: '1px solid rgba(0, 213, 245, 0.25)',
                      color: '#ffffff',
                      fontSize: '0.95rem',
                      outline: 'none',
                      fontFamily: 'var(--font-body)',
                      cursor: 'pointer'
                    }}
                  >
                    {ENQUIRY_TYPES.map((type) => (
                      <option key={type} value={type} style={{ background: '#06152d', color: '#ffffff' }}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label 
                    htmlFor="message" 
                    style={{ 
                      display: 'block', 
                      fontSize: '0.85rem', 
                      fontWeight: 700, 
                      letterSpacing: '0.04em', 
                      textTransform: 'uppercase', 
                      color: '#ffffff', 
                      marginBottom: '8px' 
                    }}
                  >
                    Message or Item Details *
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    placeholder="Describe what item you'd like to borrow, lend, or collaborate on..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '14px 18px',
                      borderRadius: 'var(--radius-md)',
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: errors.message ? '1px solid #ef4444' : '1px solid rgba(0, 213, 245, 0.25)',
                      color: '#ffffff',
                      fontSize: '0.95rem',
                      outline: 'none',
                      fontFamily: 'var(--font-body)',
                      resize: 'vertical'
                    }}
                  />
                  {errors.message && <span style={{ color: '#ef4444', fontSize: '0.78rem', marginTop: '4px', display: 'block' }}>{errors.message}</span>}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{
                    width: '100%',
                    padding: '16px',
                    fontSize: '1rem',
                    justifyContent: 'center',
                    marginTop: '8px'
                  }}
                >
                  <span>SEND ENQUIRY VIA EMAIL</span>
                  <Send size={16} />
                </button>

                <div style={{ textAlign: 'center', fontSize: '0.78rem', color: '#94a3b8' }}>
                  Opens your email client directly addressed to <strong>borrowedlife.blr@gmail.com</strong>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Honest Status Modal after trigger */}
      {statusModal && (
        <div
          role="dialog"
          aria-modal="true"
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(6, 21, 45, 0.85)',
            backdropFilter: 'blur(12px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 200,
            padding: '24px'
          }}
        >
          <div
            className="glass-card"
            style={{
              maxWidth: '600px',
              width: '100%',
              padding: '36px',
              borderRadius: 'var(--radius-xl)',
              border: '1px solid #00d5f5',
              boxShadow: '0 0 50px rgba(0, 213, 245, 0.3)',
              backgroundColor: '#0a1f3d'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  background: 'rgba(0, 213, 245, 0.15)',
                  color: '#00d5f5',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <Mail size={22} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: '#ffffff' }}>
                  Opening Your Email Client
                </h3>
                <span style={{ fontSize: '0.8rem', color: '#00d5f5' }}>
                  Direct to: {statusModal.recipient}
                </span>
              </div>
            </div>

            <p style={{ fontSize: '0.95rem', color: '#cbd5e1', lineHeight: 1.6, marginBottom: '20px' }}>
              We've triggered your default mail application with your pre-formatted enquiry. If your app did not open automatically, you can copy the message below and paste it into Gmail or your mail provider.
            </p>

            <div
              style={{
                padding: '16px',
                borderRadius: 'var(--radius-md)',
                background: 'rgba(0, 0, 0, 0.3)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.82rem',
                color: '#cbd5e1',
                maxHeight: '160px',
                overflowY: 'auto',
                whiteSpace: 'pre-wrap',
                marginBottom: '24px'
              }}
            >
              {`Subject: ${statusModal.subject}\n\n${statusModal.body}`}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'flex-end' }}>
              <button
                type="button"
                onClick={handleCopy}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '10px 20px',
                  borderRadius: '9999px',
                  fontFamily: 'var(--font-heading)',
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  backgroundColor: copied ? '#00d5f5' : 'rgba(255, 255, 255, 0.1)',
                  color: copied ? '#06152d' : '#ffffff',
                  border: '1px solid rgba(0, 213, 245, 0.3)'
                }}
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
                <span>{copied ? 'COPIED TO CLIPBOARD!' : 'COPY MESSAGE'}</span>
              </button>

              <button
                type="button"
                onClick={() => setStatusModal(null)}
                className="btn btn-primary btn-sm"
                style={{ padding: '10px 24px' }}
              >
                DONE
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
