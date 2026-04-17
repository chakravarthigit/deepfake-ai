import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Zap, Cpu, Fingerprint } from 'lucide-react';

const S = {
  page: {
    minHeight: 'calc(100vh - 64px)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    padding: '40px 24px',
    position: 'relative', overflow: 'hidden',
  },
  radialBg: {
    position: 'absolute', inset: 0,
    background: 'radial-gradient(circle at center, rgba(0,50,30,0.15) 0%, var(--surface) 60%, var(--surface-container-lowest) 100%)',
    pointerEvents: 'none',
  },
  grid: {
    maxWidth: '1200px', width: '100%', margin: '0 auto',
    display: 'grid', gridTemplateColumns: '1fr 1fr',
    gap: '64px', alignItems: 'center', position: 'relative', zIndex: 1,
  },
  badge: {
    display: 'inline-flex', alignItems: 'center',
    padding: '6px 12px', borderRadius: '4px',
    background: 'rgba(0,50,30,0.4)', border: '1px solid rgba(161,209,180,0.25)',
    marginBottom: '24px',
  },
  h1: {
    fontSize: 'clamp(40px,5vw,72px)', fontWeight: 800,
    lineHeight: 1.05, letterSpacing: '-0.02em',
    color: 'var(--on-background)', marginBottom: '20px',
  },
  sub: { fontSize: '16px', color: '#78716c', maxWidth: '480px', lineHeight: 1.7, marginBottom: '40px' },
  btnPrimary: {
    display: 'inline-flex', alignItems: 'center', gap: '10px',
    padding: '16px 32px',
    background: 'var(--primary)', color: 'var(--on-primary)',
    border: 'none', borderRadius: '4px', cursor: 'pointer',
    fontSize: '11px', fontWeight: 800,
    textTransform: 'uppercase', letterSpacing: '0.18em',
    fontFamily: 'var(--font-sans)',
    transition: 'filter 0.15s',
  },
  btnSecondary: {
    display: 'inline-flex', alignItems: 'center', gap: '10px',
    padding: '15px 32px',
    background: 'var(--surface-container-highest)',
    color: 'var(--on-surface)', border: 'none', borderRadius: '4px', cursor: 'pointer',
    fontSize: '11px', fontWeight: 800,
    textTransform: 'uppercase', letterSpacing: '0.18em',
    fontFamily: 'var(--font-sans)',
    transition: 'background 0.15s',
  },
};

const stats = [
  { Icon: Cpu,         label: 'FEATURES',    value: 'Image & Video'  },
  { Icon: Zap,         label: 'EXPLANATION', value: 'RAG Reasoning'      },
  { Icon: Fingerprint, label: 'ANALYSIS',    value: 'Agent AI'       },
];

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <motion.section
      style={S.page}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div style={S.radialBg} />

      <div style={S.grid}>
        {/* LEFT */}
        <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1, duration: 0.6 }}>
          <div style={S.badge}>
            <span className="pulse-dot" style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--primary)', marginRight: '10px', display: 'inline-block' }} />
            <span style={{ fontSize: '10px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--primary)', fontFamily: 'var(--font-mono)' }}>
              Deepfake AI Detector
            </span>
          </div>

          <h1 style={S.h1}>
            Deepfake<br />
            <em style={{ color: 'var(--primary)', fontStyle: 'italic' }}>AI Detector</em>
          </h1>

          <p style={S.sub}>
            Upload images or videos and detect deepfakes using AI.
            Our advanced models explain their reasoning step-by-step.
          </p>

          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '48px' }}>
            <button
              className="tactile-glow"
              style={S.btnPrimary}
              onClick={() => navigate('/upload')}
              onMouseEnter={e => e.currentTarget.style.filter = 'brightness(1.12)'}
              onMouseLeave={e => e.currentTarget.style.filter = 'brightness(1)'}
            >
              Get Started <ArrowRight size={14} />
            </button>
            <button
              style={S.btnSecondary}
              onMouseEnter={e => e.currentTarget.style.background = 'var(--surface-container-high)'}
              onMouseLeave={e => e.currentTarget.style.background = 'var(--surface-container-highest)'}
            >
              Learn More
            </button>
          </div>

          {/* Stats row */}
          <div style={{ display: 'flex', gap: '32px', borderTop: '1px solid rgba(66,72,67,0.3)', paddingTop: '24px' }}>
            {stats.map(({ Icon, label, value }) => (
              <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Icon size={16} color="var(--primary)" />
                <div>
                  <div style={{ fontSize: '9px', color: '#78716c', textTransform: 'uppercase', letterSpacing: '0.15em', fontFamily: 'var(--font-mono)' }}>{label}</div>
                  <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--on-surface)', fontFamily: 'var(--font-mono)' }}>{value}</div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* RIGHT — Forensic scan card */}
        <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2, duration: 0.6 }}>
          <div style={{
            position: 'relative', borderRadius: '8px',
            background: 'var(--surface-container-low)',
            border: '1px solid rgba(66,72,67,0.15)',
            overflow: 'hidden',
            boxShadow: '0 25px 60px rgba(0,0,0,0.5)',
            aspectRatio: '1',
          }}>
            {/* Dark overlay face image placeholder */}
            <div style={{
              width: '100%', height: '100%',
              background: 'linear-gradient(135deg, #1a1a1a 0%, #0e0e0e 100%)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              position: 'relative', overflow: 'hidden',
            }}>
              {/* Grid lines */}
              <div style={{
                position: 'absolute', inset: 0,
                backgroundImage: 'linear-gradient(rgba(161,209,180,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(161,209,180,0.04) 1px, transparent 1px)',
                backgroundSize: '32px 32px',
              }} />

              {/* Center scan target */}
              <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{
                  width: '160px', height: '160px', borderRadius: '50%',
                  border: '1px solid rgba(161,209,180,0.2)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  position: 'relative',
                }}>
                  <div style={{
                    width: '100px', height: '100px', borderRadius: '50%',
                    border: '1px solid rgba(161,209,180,0.35)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <div style={{
                      width: '48px', height: '48px', borderRadius: '50%',
                      border: '2px solid var(--primary)',
                      boxShadow: '0 0 20px rgba(161,209,180,0.4)',
                    }} />
                  </div>
                  {/* Corner brackets */}
                  <div style={{ position: 'absolute', top: '-2px', left: '-2px', width: '20px', height: '20px', borderTop: '2px solid var(--primary)', borderLeft: '2px solid var(--primary)' }} />
                  <div style={{ position: 'absolute', top: '-2px', right: '-2px', width: '20px', height: '20px', borderTop: '2px solid var(--primary)', borderRight: '2px solid var(--primary)' }} />
                  <div style={{ position: 'absolute', bottom: '-2px', left: '-2px', width: '20px', height: '20px', borderBottom: '2px solid var(--primary)', borderLeft: '2px solid var(--primary)' }} />
                  <div style={{ position: 'absolute', bottom: '-2px', right: '-2px', width: '20px', height: '20px', borderBottom: '2px solid var(--primary)', borderRight: '2px solid var(--primary)' }} />
                </div>
              </div>

              {/* Scanline */}
              <div className="scanline-anim" style={{ position: 'absolute', inset: 0 }} />

              {/* Top-left label */}
              <div style={{ position: 'absolute', top: '24px', left: '24px' }}>
                <div style={{ width: '32px', height: '2px', background: 'var(--primary)', marginBottom: '6px' }} />
                <div style={{ fontSize: '10px', fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.15em', fontFamily: 'var(--font-mono)' }}>
                  Target_Found
                </div>
              </div>

              {/* Bottom-right confidence */}
              <div style={{ position: 'absolute', bottom: '24px', right: '24px', textAlign: 'right' }}>
                <div style={{ fontSize: '28px', fontWeight: 800, color: 'var(--tertiary)', fontFamily: 'var(--font-mono)', lineHeight: 1 }}>95.04%</div>
                <div style={{ fontSize: '10px', color: '#57534e', textTransform: 'uppercase', letterSpacing: '0.2em', fontFamily: 'var(--font-mono)' }}>Confidence_Score</div>
              </div>

              {/* Live badge */}
              <div style={{ position: 'absolute', bottom: '24px', left: '24px' }}>
                <div style={{
                  display: 'inline-flex', alignItems: 'center', gap: '6px',
                  padding: '4px 10px', borderRadius: '4px',
                  background: 'rgba(161,209,180,0.1)',
                  border: '1px solid rgba(161,209,180,0.3)',
                  fontSize: '9px', fontWeight: 700, color: 'var(--primary)',
                  textTransform: 'uppercase', letterSpacing: '0.1em', fontFamily: 'var(--font-mono)',
                }}>
                  <div className="pulse-dot" style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--primary)' }} />
                  LIVE SCAN
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Responsive fix for smaller screens */}
      <style>{`
        @media (max-width: 900px) {
          .landing-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </motion.section>
  );
}
