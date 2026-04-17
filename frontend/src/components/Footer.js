import React from 'react';

export default function Footer() {
  return (
    <footer style={{
      width: '100%', padding: '16px 32px',
      background: 'var(--surface-container-lowest)',
      borderTop: '1px solid rgba(66,72,67,0.2)',
      display: 'flex', flexWrap: 'wrap',
      justifyContent: 'space-between', alignItems: 'center', gap: '16px',
      fontSize: '10px', textTransform: 'uppercase',
      letterSpacing: '0.15em', color: '#57534e',
      fontFamily: 'var(--font-mono)',
    }}>
      <span>© 2024 FORENSIC AI. DATA ENCRYPTED.</span>
      <div style={{ display: 'flex', gap: '24px' }}>
        {['Protocols', 'Terminal', 'Support'].map(l => (
          <a
            key={l}
            href="#"
            style={{ color: 'inherit', textDecoration: 'none', transition: 'color 0.15s' }}
            onMouseEnter={e => e.target.style.color = 'var(--primary)'}
            onMouseLeave={e => e.target.style.color = '#57534e'}
          >
            {l}
          </a>
        ))}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--tertiary)' }}>
        <div className="pulse-dot" style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--tertiary)' }} />
        <span>Server Status: Nominal</span>
      </div>
    </footer>
  );
}
