import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function AnalysisPage() {
  const navigate = useNavigate();
  const [result, setResult] = useState(null);

  useEffect(() => {
    const raw = sessionStorage.getItem('deepfake_result');
    if (!raw) { navigate('/'); return; }
    try { setResult(JSON.parse(raw)); } catch { navigate('/'); }
  }, [navigate]);

  if (!result) return null;

  const isFake = result.prediction === 'FAKE';
  const conf = result.confidence ?? 0;
  
  // Minimal Colors: Black vs High-Contrast Warning (e.g., Red) for a white background
  // The user requested NO neon colors and minimal aesthetic.
  const color = isFake ? '#ff4444' : '#111111';

  return (
    <motion.div
      style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        minHeight: '100vh', padding: '24px', textAlign: 'center'
      }}
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '64px' }}>
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          style={{
            fontSize: '8vw', fontWeight: 700, fontFamily: 'sans-serif',
            color: color, letterSpacing: '-0.02em', lineHeight: 1
          }}
        >
          {result.prediction}
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          style={{
            fontSize: '2vw', color: '#888', fontFamily: 'monospace'
          }}
        >
          {conf.toFixed(1)}% CONFIDENCE
        </motion.div>
      </div>

      <button
        onClick={() => { sessionStorage.removeItem('deepfake_result'); navigate('/'); }}
        style={{
          padding: '12px 24px', background: 'transparent',
          color: '#666', border: '1px solid #ddd', borderRadius: '4px', cursor: 'pointer',
          fontFamily: 'monospace', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.1em',
          transition: 'all 0.2s', marginTop: 'auto', position: 'absolute', bottom: '40px'
        }}
        onMouseEnter={e => { e.currentTarget.style.color = '#fff'; e.currentTarget.style.backgroundColor = '#22c55e'; e.currentTarget.style.borderColor = '#22c55e'; }}
        onMouseLeave={e => { e.currentTarget.style.color = '#666'; e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.borderColor = '#ddd'; }}
      >
        Analyze Another
      </button>
    </motion.div>
  );
}
