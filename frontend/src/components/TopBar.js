import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Search, Settings, Bell, ShieldCheck } from 'lucide-react';
import { useTheme } from '../ThemeContext';

export default function TopBar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { isDark, toggleTheme } = useTheme();

  const navLinks = [
    { label: 'RESULT', path: '/analysis' },
    { label: 'UPLOAD', path: '/upload' },
  ];

  return (
    <header style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
      height: '64px',
      background: isDark ? 'linear-gradient(180deg,#1A1A1A 0%,#121212 100%)' : 'linear-gradient(180deg,#ffffff 0%,#f5f5f5 100%)',
      borderBottom: `1px solid ${isDark ? 'rgba(66,72,67,0.3)' : 'rgba(0,0,0,0.1)'}`,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0 24px',
    }}>
      {/* Left */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
        <span
          onClick={() => navigate('/')}
          style={{
            fontSize: '18px', fontWeight: 800,
            textTransform: 'uppercase', letterSpacing: '0.2em',
            color: 'var(--primary)', cursor: 'pointer', userSelect: 'none',
          }}
        >
          Deepfake<span style={{ color: 'var(--on-background)' }}> AI</span> Detector
        </span>

        <nav style={{ display: 'flex', gap: '24px' }}>
          {navLinks.map(link => (
            <button
              key={link.label}
              onClick={() => link.path && navigate(link.path)}
              style={{
                background: 'none', border: 'none', cursor: link.path ? 'pointer' : 'default',
                fontSize: '10px', fontWeight: 700,
                textTransform: 'uppercase', letterSpacing: '0.15em',
                color: location.pathname === link.path ? 'var(--primary)' : '#78716c',
                borderBottom: location.pathname === link.path ? '2px solid var(--primary)' : '2px solid transparent',
                paddingBottom: '4px',
                transition: 'color 0.15s',
                fontFamily: 'var(--font-sans)',
              }}
              onMouseEnter={e => { if (location.pathname !== link.path) e.target.style.color = 'var(--tertiary)'; }}
              onMouseLeave={e => { if (location.pathname !== link.path) e.target.style.color = '#78716c'; }}
            >
              {link.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Right */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <button
          onClick={toggleTheme}
          style={{
            display: 'flex', alignItems: 'center', gap: '8px',
            background: 'var(--surface-container-lowest)',
            border: '1px solid var(--outline-variant)',
            padding: '8px 16px', borderRadius: '4px',
            color: 'var(--on-surface)', cursor: 'pointer',
            fontSize: '10px', fontWeight: 700, textTransform: 'uppercase',
            letterSpacing: '0.15em', fontFamily: 'var(--font-sans)',
            transition: 'all 0.15s'
          }}
          onMouseEnter={e => { e.currentTarget.style.background = 'var(--surface-container-high)'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'var(--surface-container-lowest)'; }}
        >
          <span style={{ fontSize: '14px' }}>{isDark ? '☀️' : '🌙'}</span> {isDark ? 'Light Mode' : 'Dark Mode'}
        </button>
      </div>
    </header>
  );
}
