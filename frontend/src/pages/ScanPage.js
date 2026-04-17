import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Zap, AlertTriangle } from 'lucide-react';
import Loader from '../components/Loader';

const INIT_LOGS = [
  { time: '14:22:01', tag: 'SYSTEM', msg: 'Uploading media to server...', color: 'var(--primary)' },
  { time: '14:22:04', tag: 'SCAN', msg: 'Detecting faces...', color: 'var(--primary)' },
  { time: '14:22:05', tag: 'MODEL', msg: 'Running Hybrid AI model...', color: 'var(--tertiary)' },
  { time: '14:22:08', tag: 'HEATMAP', msg: 'Generating heatmap...', color: 'var(--primary)' },
  { time: '14:22:12', tag: 'RAG', msg: 'Retrieving AI reasoning...', color: 'var(--primary)' },
  { time: '14:22:15', tag: 'AGENT', msg: 'Synthesizing Agent AI analysis...', color: '#57534e' },
];

function MetricBox({ label, value, progress, color }) {
  return (
    <div style={{ background: 'var(--surface-container-low)', padding: '16px', borderRadius: '8px', border: '1px solid rgba(66,72,67,0.08)' }}>
      <div style={{ fontSize: '10px', color: '#78716c', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: '8px', fontFamily: 'var(--font-mono)' }}>{label}</div>
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: '8px' }}>
        <div style={{ fontSize: '18px', fontWeight: 800, color: 'var(--on-background)', fontFamily: 'var(--font-mono)' }}>{value}</div>
        <div style={{ flex: 1, height: '4px', background: 'var(--surface-container-highest)', borderRadius: '4px', marginBottom: '5px', overflow: 'hidden' }}>
          <div style={{ height: '100%', width: `${progress}%`, background: color, borderRadius: '4px' }} />
        </div>
      </div>
    </div>
  );
}

export default function ScanPage() {
  const [progress, setProgress] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    // Check if we have a result stored — if so redirect
    const raw = sessionStorage.getItem('deepfake_result');
    if (raw) { navigate('/analysis'); return; }

    const iv = setInterval(() => {
      setProgress(p => {
        if (p >= 100) { clearInterval(iv); setTimeout(() => navigate('/analysis'), 800); return 100; }
        return p + 0.6;
      });
    }, 60);
    return () => clearInterval(iv);
  }, [navigate]);

  return (
    <motion.div
      style={{ padding: '32px', marginLeft: '256px', minHeight: 'calc(100vh - 128px)', display: 'flex', alignItems: 'center' }}
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
    >
      <div style={{ maxWidth: '1100px', width: '100%', display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
        {/* Left */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Progress card */}
          <div style={{ background: 'linear-gradient(145deg,#1a1a1a,#111)', borderRadius: '12px', padding: '40px', border: '1px solid rgba(66,72,67,0.1)', boxShadow: '0 24px 60px rgba(0,0,0,0.4)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '48px' }}>
              <div>
                <span style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--primary)', display: 'block', marginBottom: '6px', fontFamily: 'var(--font-mono)' }}>Deepfake AI Detector</span>
                <h1 style={{ fontSize: '28px', fontWeight: 800, color: 'var(--on-background)', lineHeight: 1.1 }}>Analysis in Progress</h1>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--tertiary)', display: 'block', marginBottom: '6px', fontFamily: 'var(--font-mono)' }}>Processing</span>
                <div style={{ fontSize: '20px', fontWeight: 800, fontFamily: 'var(--font-mono)' }}>12ms</div>
              </div>
            </div>

            <div style={{ marginBottom: '40px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Zap size={14} color="var(--tertiary)" fill="var(--tertiary)" />
                  <span style={{ fontSize: '10px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--on-surface-variant)', fontFamily: 'var(--font-mono)' }}>Neural AI Processing</span>
                </div>
                <div style={{ fontSize: '24px', fontWeight: 800, fontFamily: 'var(--font-mono)', letterSpacing: '-1px' }}>{progress.toFixed(1)}%</div>
              </div>
              <div style={{ height: '24px', background: 'var(--surface-container-lowest)', borderRadius: '4px', overflow: 'hidden', border: '1px solid rgba(66,72,67,0.2)', padding: '3px' }}>
                <motion.div
                  className="progress-glow"
                  style={{ height: '100%', borderRadius: '3px', position: 'relative', width: `${progress}%` }}
                  transition={{ duration: 0.2 }}
                >
                  <div style={{ position: 'absolute', inset: 0, background: 'rgba(255,255,255,0.08)', mixBlendMode: 'overlay' }} />
                </motion.div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '6px' }}>
                <span style={{ fontSize: '9px', color: '#57534e', textTransform: 'uppercase', fontFamily: 'var(--font-mono)' }}>T-MINUS 04:12</span>
                <span style={{ fontSize: '9px', color: '#57534e', textTransform: 'uppercase', fontFamily: 'var(--font-mono)' }}>BLOCK_ID: FB-9921</span>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px' }}>
              <MetricBox label="Video Analysis" value="Active" progress={66} color="var(--primary)" />
              <MetricBox label="Image Analysis" value="Active" progress={75} color="var(--tertiary)" />
              <MetricBox label="Face Scan" value="Active" progress={25} color="var(--primary)" />
            </div>
          </div>

          {/* Console log */}
          <div style={{ background: 'var(--surface-container-lowest)', borderRadius: '8px', border: '1px solid rgba(66,72,67,0.12)', overflow: 'hidden', height: '200px', display: 'flex', flexDirection: 'column' }}>
            <div style={{ background: 'var(--surface-container)', padding: '10px 16px', borderBottom: '1px solid rgba(66,72,67,0.08)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div className="pulse-dot" style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--primary)' }} />
                <span style={{ fontSize: '10px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--on-surface)', fontFamily: 'var(--font-mono)' }}>System Telemetry</span>
              </div>
              <span style={{ fontSize: '9px', color: '#57534e', fontFamily: 'var(--font-mono)' }}>X-AXIS_ACTIVE</span>
            </div>
            <div style={{ flex: 1, padding: '12px 16px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {INIT_LOGS.map((log, i) => (
                <div key={i} style={{ display: 'flex', gap: '16px', fontFamily: 'var(--font-mono)', fontSize: '11px' }}>
                  <span style={{ color: '#57534e', flexShrink: 0 }}>[{log.time}]</span>
                  <span style={{ color: log.color, flexShrink: 0 }}>{log.tag}:</span>
                  <span style={{ color: '#a8a29e' }}>{log.msg}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Loader animation */}
          <div style={{ background: 'linear-gradient(145deg,#1a1a1a,#111)', borderRadius: '12px', overflow: 'hidden', border: '1px solid rgba(66,72,67,0.12)', padding: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
            <div style={{ padding: '8px 12px', background: 'rgba(0,0,0,0.6)', borderRadius: '4px', fontSize: '9px', fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.1em', fontFamily: 'var(--font-mono)' }}>
              LIVE_ANALYSIS
            </div>
            <Loader />
            <div>
              <h3 style={{ fontSize: '10px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', color: '#78716c', marginBottom: '12px', fontFamily: 'var(--font-mono)' }}>Target Identification</h3>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', background: 'var(--surface-container-lowest)', padding: '12px', borderRadius: '4px', border: '1px solid rgba(66,72,67,0.15)' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '50%', border: '1px solid rgba(161,209,180,0.25)', background: 'var(--surface-container-high)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <span style={{ fontSize: '16px' }}>👤</span>
                </div>
                <div>
                  <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--on-surface)', fontFamily: 'var(--font-mono)' }}>Subject_B-92</div>
                  <div style={{ fontSize: '10px', color: '#78716c', fontFamily: 'var(--font-mono)' }}>Metadata: Encrypted</div>
                </div>
              </div>
            </div>
          </div>

          {/* Confidence preview */}
          <div style={{ background: 'var(--surface-container-low)', border: '1px solid rgba(66,72,67,0.08)', borderRadius: '8px', padding: '24px' }}>
            <h3 style={{ fontSize: '10px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', color: '#78716c', marginBottom: '20px', fontFamily: 'var(--font-mono)' }}>AI Prediction</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {[
                { label: 'Real Probability',    pct: 12, color: 'var(--primary)' },
                { label: 'Fake Probability',  pct: 88, color: 'var(--tertiary)', glow: true },
              ].map(item => (
                <div key={item.label}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                    <span style={{ fontSize: '10px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--on-surface-variant)', fontFamily: 'var(--font-mono)' }}>{item.label}</span>
                    <span style={{ fontSize: '10px', fontWeight: 700, color: item.color, fontFamily: 'var(--font-mono)' }}>{item.pct}%</span>
                  </div>
                  <div style={{ height: '4px', background: 'var(--surface-container-highest)', borderRadius: '4px', overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${item.pct}%`, background: item.color, boxShadow: item.glow ? '0 0 8px rgba(255,186,56,0.4)' : 'none' }} />
                  </div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: '24px', paddingTop: '20px', borderTop: '1px solid rgba(66,72,67,0.15)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                <AlertTriangle size={14} color="var(--tertiary)" />
                <span style={{ fontSize: '10px', fontWeight: 700, color: 'var(--tertiary)', textTransform: 'uppercase', letterSpacing: '0.15em', fontFamily: 'var(--font-mono)' }}>Action Required</span>
              </div>
              <p style={{ fontSize: '11px', color: '#78716c', lineHeight: 1.6 }}>
                High-probability deepfake detected. Please wait for final AI reasoning report.
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
