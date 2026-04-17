import React, { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useDropzone } from 'react-dropzone';
import axios from 'axios';
import toast from 'react-hot-toast';
import Navbar from '../components/Navbar';
import Loader from '../components/Loader';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:8000';

// ── Tick animation ────────────────────────────────────────────────────────────
function TickOverlay({ onDone }) {
  React.useEffect(() => {
    const timer = setTimeout(onDone, 1800);
    return () => clearTimeout(timer);
  }, [onDone]);

  return (
    <motion.div
      className="tick-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <motion.div
        className="tick-circle"
        initial={{ scale: 0, rotate: -45 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 400, damping: 20, delay: 0.1 }}
      >
        <motion.span
          className="tick-icon"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.3 }}
        >
          ✅
        </motion.span>
      </motion.div>
      <motion.div
        className="tick-label"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        Analysis Complete!
      </motion.div>
    </motion.div>
  );
}

// ── Loading Overlay ───────────────────────────────────────────────────────────
const LOADING_STEPS = ['Uploading media...', 'Detecting faces with MTCNN...', 'Running Hybrid AI model...', 'Generating Grad-CAM heatmap...', 'Building AI reasoning...'];

function LoadingOverlay() {
  const [stepIdx, setStepIdx] = React.useState(0);

  React.useEffect(() => {
    const iv = setInterval(() => setStepIdx((s) => (s + 1) % LOADING_STEPS.length), 1400);
    return () => clearInterval(iv);
  }, []);

  return (
    <motion.div
      className="loading-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <Loader />

      <div>
        <motion.div
          className="loading-text"
          key={stepIdx}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          {LOADING_STEPS[stepIdx]}
        </motion.div>
        <div className="loading-sub">Please wait while our AI analyzes your media</div>
      </div>

      <div className="progress-bar-wrapper">
        <div className="progress-bar-fill" />
      </div>
    </motion.div>
  );
}

// ── Detection Page ────────────────────────────────────────────────────────────
export default function DetectionPage() {
  const [mode, setMode] = useState('image');
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showTick, setShowTick] = useState(false);
  const navigate = useNavigate();

  const onDrop = useCallback((accepted) => {
    if (!accepted.length) return;
    const f = accepted[0];
    setFile(f);
    if (f.type.startsWith('image/')) {
      setPreview(URL.createObjectURL(f));
    } else {
      setPreview(null);
    }
  }, []);

  const imageTypes = { 'image/*': ['.jpg', '.jpeg', '.png', '.webp', '.bmp'] };
  const videoTypes = { 'video/*': ['.mp4', '.avi', '.mov', '.mkv', '.webm'] };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: mode === 'image' ? imageTypes : videoTypes,
    maxFiles: 1,
    maxSize: 200 * 1024 * 1024,
  });

  const handleAnalyze = async () => {
    if (!file) return toast.error('Please upload a file first');
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      const endpoint = mode === 'image' ? '/predict/image' : '/predict/video';
      const res = await axios.post(`${API_BASE}${endpoint}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        timeout: 120000,
      });
      setLoading(false);
      setShowTick(true);
      // Store result and navigate after tick
      sessionStorage.setItem('deepfake_result', JSON.stringify({ ...res.data, mode, fileName: file.name }));
    } catch (err) {
      setLoading(false);
      const msg = err?.response?.data?.detail || err.message || 'Analysis failed';
      toast.error(`Error: ${msg}`);
    }
  };

  const handleTickDone = () => {
    setShowTick(false);
    navigate('/result');
  };

  const clearFile = (e) => {
    e.stopPropagation();
    setFile(null);
    setPreview(null);
  };

  return (
    <div className="detect-page">
      <AnimatePresence>
        {loading && <LoadingOverlay key="loader" />}
        {showTick && <TickOverlay key="tick" onDone={handleTickDone} />}
      </AnimatePresence>

      <Navbar />

      <motion.div
        className="detect-header"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="detect-title">
          <span className="gradient-text">Deepfake</span> Detector
        </h1>
        <p className="detect-subtitle">Upload an image or video to analyze with our AI model</p>
      </motion.div>

      {/* Mode Tabs */}
      <motion.div
        className="detect-tabs"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <button
          className={`detect-tab ${mode === 'image' ? 'active' : ''}`}
          onClick={() => { setMode('image'); setFile(null); setPreview(null); }}
        >
          🖼️ Image
        </button>
        <button
          className={`detect-tab ${mode === 'video' ? 'active' : ''}`}
          onClick={() => { setMode('video'); setFile(null); setPreview(null); }}
        >
          🎬 Video
        </button>
      </motion.div>

      {/* Upload Zone */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        style={{ width: '100%', maxWidth: '680px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}
      >
        {!file ? (
          <div
            {...getRootProps()}
            className={`upload-zone ${isDragActive ? 'drag-over' : ''}`}
          >
            <input {...getInputProps()} />
            <div className="upload-icon">
              {isDragActive ? '⬇️' : mode === 'image' ? '🖼️' : '🎬'}
            </div>
            <div className="upload-title">
              {isDragActive ? 'Drop it here!' : `Drop your ${mode} here`}
            </div>
            <div className="upload-hint">
              or click to browse from your computer
            </div>
            <div className="upload-formats">
              {mode === 'image'
                ? ['JPG', 'PNG', 'WEBP', 'BMP'].map((f) => <span key={f} className="format-badge">{f}</span>)
                : ['MP4', 'AVI', 'MOV', 'MKV'].map((f) => <span key={f} className="format-badge">{f}</span>)
              }
            </div>
          </div>
        ) : (
          <motion.div
            className="preview-card"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            {preview ? (
              <img src={preview} alt="preview" className="preview-thumb" />
            ) : (
              <div className="preview-thumb" style={{
                background: 'rgba(139,92,246,0.1)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '36px', border: '1px solid var(--border)'
              }}>🎬</div>
            )}
            <div className="preview-info">
              <div className="preview-name">{file.name}</div>
              <div className="preview-size">{(file.size / 1024 / 1024).toFixed(2)} MB</div>
              <button
                onClick={clearFile}
                style={{
                  padding: '6px 16px',
                  background: 'rgba(239,68,68,0.1)',
                  border: '1px solid rgba(239,68,68,0.3)',
                  borderRadius: '8px',
                  color: '#ef4444',
                  cursor: 'pointer',
                  fontSize: '12px',
                  fontWeight: '600',
                }}
              >
                ✕ Remove
              </button>
            </div>
          </motion.div>
        )}

        <motion.button
          className="btn-primary analyze-btn"
          onClick={handleAnalyze}
          disabled={!file || loading}
          whileHover={file ? { scale: 1.02 } : {}}
          whileTap={file ? { scale: 0.98 } : {}}
          style={{
            opacity: file ? 1 : 0.5,
            cursor: file ? 'pointer' : 'not-allowed',
          }}
        >
          {loading ? '⏳ Analyzing...' : '⚡ Analyze Now'}
        </motion.button>

        {/* Info chips */}
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center', marginTop: '8px' }}>
          {['🧠 Hybrid AI', '👁️ MTCNN', '🔥 Grad-CAM', '📚 RAG'].map((chip) => (
            <span
              key={chip}
              style={{
                padding: '6px 14px',
                background: 'rgba(139,92,246,0.08)',
                border: '1px solid rgba(139,92,246,0.2)',
                borderRadius: '20px',
                fontSize: '12px',
                color: 'var(--text-secondary)',
              }}
            >
              {chip}
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
