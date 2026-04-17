import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Terminal, Microscope, Scan, BarChart3, History, Lock } from 'lucide-react';

const navItems = [
  { id: '/upload',   label: 'Upload',  Icon: Microscope },
  { id: '/scan',     label: 'Scan',    Icon: Scan       },
  { id: '/analysis', label: 'Result',  Icon: BarChart3  },
];

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <aside style={{
      position: 'fixed', left: 0, top: 0, bottom: 0,
      width: '256px', zIndex: 40,
      background: 'var(--surface)',
      borderRight: '1px solid rgba(66,72,67,0.18)',
      display: 'flex', flexDirection: 'column',
      paddingTop: '80px', paddingBottom: '24px',
    }}>
      {/* Identity Tag */}
      <div style={{ padding: '0 24px', marginBottom: '32px', display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{
          width: '40px', height: '40px', borderRadius: '4px',
          background: 'var(--primary-container)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Terminal size={18} color="var(--primary)" />
        </div>
        <div>
          <p style={{ fontSize: '10px', fontWeight: 900, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.15em' }}>AI Admin</p>
          <p style={{ fontSize: '10px', color: '#78716c', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Student User</p>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '0 12px', display: 'flex', flexDirection: 'column', gap: '2px' }}>
        {navItems.map(({ id, label, Icon }) => {
          const active = location.pathname === id;
          return (
            <button
              key={id}
              onClick={() => navigate(id)}
              className={`nav-item ${active ? 'nav-item-active' : ''}`}
              style={{
                width: '100%', background: 'none', border: 'none', cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: '16px',
                padding: '12px 16px', borderRadius: '4px',
                fontSize: '10px', fontWeight: 700,
                textTransform: 'uppercase', letterSpacing: '0.15em',
                fontFamily: 'var(--font-sans)',
                color: active ? 'var(--primary)' : '#78716c',
                textAlign: 'left',
                transition: 'all 0.15s ease',
              }}
            >
              <Icon size={18} />
              <span>{label}</span>
            </button>
          );
        })}
      </nav>

      {/* New Analysis CTA */}
      <div style={{ padding: '0 24px' }}>
        <button
          onClick={() => navigate('/upload')}
          className="tactile-button"
          style={{
            width: '100%', padding: '12px',
            background: 'var(--primary)', color: 'var(--on-primary)',
            border: 'none', borderRadius: '4px', cursor: 'pointer',
            fontSize: '10px', fontWeight: 800,
            textTransform: 'uppercase', letterSpacing: '0.15em',
            fontFamily: 'var(--font-sans)',
            transition: 'filter 0.15s',
          }}
          onMouseEnter={e => e.currentTarget.style.filter = 'brightness(1.1)'}
          onMouseLeave={e => e.currentTarget.style.filter = 'brightness(1)'}
        >
          NEW UPLOAD
        </button>
      </div>
    </aside>
  );
}
