import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

// ── Animated confidence bar ───────────────────────────────────────────────────
function ConfidenceBar({ value, isFake }) {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setWidth(value), 300);
    return () => clearTimeout(t);
  }, [value]);

  return (
    <div className="confidence-bar-wrap">
      <div
        className={`confidence-bar-fill ${isFake ? 'fake' : 'real'}`}
        style={{ width: `${width}%` }}
      />
    </div>
  );
}

export default function ResultPage() {
  const navigate = useNavigate();
  const [result, setResult] = useState(null);

  useEffect(() => {
    const raw = sessionStorage.getItem('deepfake_result');
    if (!raw) {
      navigate('/detect');
      return;
    }
    try {
      setResult(JSON.parse(raw));
    } catch {
      navigate('/detect');
    }
  }, [navigate]);

  if (!result) return null;

  const isFake = result.prediction === 'FAKE';
  const conf = result.confidence ?? 0;

  return (
    <div className="result-page">
      <Navbar />
      <div className="result-container">

        {/* Header */}
        <motion.div
          className="result-header"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-label">Analysis Complete</div>
          <h1 style={{ fontSize: 'clamp(28px,4vw,44px)' }}>
            Detection <span className="gradient-text">Results</span>
          </h1>
        </motion.div>

        {/* Verdict Card */}
        <motion.div
          className={`verdict-card glass-card ${isFake ? 'fake' : 'real'}`}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.2 }}
        >
          <div style={{ fontSize: '56px', marginBottom: '8px' }}>
            {isFake ? '🚨' : '✅'}
          </div>
          <div className={`verdict-label ${isFake ? 'fake' : 'real'}`}>
            {result.prediction}
          </div>
          <div className="verdict-confidence">
            Confidence: <strong style={{ color: isFake ? 'var(--red)' : 'var(--green)' }}>{conf.toFixed(1)}%</strong>
          </div>
          <ConfidenceBar value={conf} isFake={isFake} />

          {/* Metadata chips */}
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap', marginTop: '20px' }}>
            {result.fileName && (
              <span style={{ padding: '6px 14px', background: 'rgba(255,255,255,0.05)', borderRadius: '20px', fontSize: '12px', color: 'var(--text-secondary)' }}>
                📁 {result.fileName}
              </span>
            )}
            {result.faces_detected !== undefined && (
              <span style={{ padding: '6px 14px', background: 'rgba(255,255,255,0.05)', borderRadius: '20px', fontSize: '12px', color: 'var(--text-secondary)' }}>
                👁️ {result.faces_detected} face{result.faces_detected !== 1 ? 's' : ''} detected
              </span>
            )}
            {result.frames_analyzed !== undefined && (
              <span style={{ padding: '6px 14px', background: 'rgba(255,255,255,0.05)', borderRadius: '20px', fontSize: '12px', color: 'var(--text-secondary)' }}>
                🎬 {result.frames_analyzed} frames analyzed
              </span>
            )}
          </div>
        </motion.div>

        {/* Grid: Heatmap + Reasoning */}
        <div className="result-grid">

          {/* Explainable AI - Heatmap */}
          <motion.div
            className="result-card"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <div className="result-card-title">
              <span>🔥</span> Grad-CAM Heatmap
            </div>
            {result.heatmap ? (
              <img
                src={`data:image/png;base64,${result.heatmap}`}
                alt="Grad-CAM heatmap"
                className="heatmap-img"
              />
            ) : (
              <div style={{
                height: '220px',
                background: 'rgba(139,92,246,0.05)',
                border: '1px dashed rgba(139,92,246,0.3)',
                borderRadius: '12px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                color: 'var(--text-secondary)',
              }}>
                <span style={{ fontSize: '36px' }}>🔥</span>
                <span style={{ fontSize: '13px' }}>Heatmap not available</span>
                <span style={{ fontSize: '11px', opacity: 0.7 }}>Grad-CAM requires compatible model layer</span>
              </div>
            )}
            <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '12px', lineHeight: '1.6' }}>
              Red/yellow regions indicate areas that most influenced the AI's prediction. Concentrated regions on facial boundaries suggest manipulation.
            </p>
          </motion.div>

          {/* RAG Reasoning */}
          <motion.div
            className="result-card"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <div className="result-card-title">
              <span>📚</span> RAG Reasoning
            </div>
            <ul className="reasoning-bullets">
              {(result.rag_reasoning || []).map((r, i) => (
                <li className="reasoning-bullet" key={i}>
                  <div className="reasoning-bullet-dot" />
                  <span>{r}</span>
                </li>
              ))}
              {(!result.rag_reasoning || !result.rag_reasoning.length) && (
                <li style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>No RAG patterns retrieved.</li>
              )}
            </ul>
          </motion.div>
        </div>

        {/* Agentic AI Steps */}
        <motion.div
          className="result-card"
          style={{ marginBottom: '24px' }}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <div className="result-card-title">
            <span>🤖</span> Agentic AI Reasoning Pipeline
          </div>
          <div className="agent-steps">
            {(result.agent_reasoning?.steps || []).map((step) => (
              <div className="agent-step" key={step.step}>
                <div className="agent-step-num">{step.step}</div>
                <div className="agent-step-content">
                  <div className="agent-step-name">{step.name}</div>
                  <div className="agent-step-text">{step.output}</div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Key bullets */}
        {result.agent_reasoning?.bullets?.length > 0 && (
          <motion.div
            className="result-card"
            style={{ marginBottom: '32px' }}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.5, delay: 0.7 }}
          >
            <div className="result-card-title">
              <span>{isFake ? '⚠️' : '✅'}</span> Key Findings
            </div>
            <ul className="reasoning-bullets">
              {result.agent_reasoning.bullets.map((b, i) => (
                <li className="reasoning-bullet" key={i}>
                  <div className="reasoning-bullet-dot" style={{ background: isFake ? 'var(--red)' : 'var(--green)' }} />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        )}

        {/* Try Again */}
        <div style={{ textAlign: 'center' }}>
          <Link to="/detect" className="btn-primary try-again-btn">
            🔄 Analyze Another File
          </Link>
        </div>
      </div>

      <footer className="footer" style={{ marginTop: '60px' }}>
        <p>© 2024 <span>DeepShield AI</span> · Hybrid Swin+ViViT · 95.04% Accuracy</p>
      </footer>
    </div>
  );
}
