import React, { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useDropzone } from 'react-dropzone';
import axios from 'axios';
import toast from 'react-hot-toast';

const API = process.env.REACT_APP_API_URL || 'http://localhost:8000';

function LoadingOverlay() {
  return (
    <motion.div
      style={{
        position: 'fixed', inset: 0, zIndex: 9999,
        background: '#ffffff',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '24px'
      }}
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
        style={{ width: '40px', height: '40px', border: '2px solid rgba(34,197,94,0.1)', borderTopColor: '#22c55e', borderRadius: '50%' }}
      />
      <div style={{ fontFamily: 'monospace', letterSpacing: '0.2em', textTransform: 'uppercase', fontSize: '10px', color: '#555' }}>
        Analyzing Subject...
      </div>
    </motion.div>
  );
}

export default function UploadPage() {
  const [mode, setMode] = useState('image');
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const onDrop = useCallback((accepted) => {
    if (!accepted.length) return;
    const f = accepted[0];
    setFile(f);
    if (f.type.startsWith('image/')) setPreview(URL.createObjectURL(f));
    else setPreview(null);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: mode === 'image' ? { 'image/*': ['.jpg', '.jpeg', '.png', '.webp'] } : { 'video/*': ['.mp4', '.avi', '.mov', '.mkv'] },
    maxFiles: 1,
  });

  const handleAnalyze = async () => {
    if (!file) return toast.error('NO FILE SELECTED');
    setLoading(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      const res = await axios.post(`${API}/predict/${mode}`, fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      sessionStorage.setItem('deepfake_result', JSON.stringify({ ...res.data, mode }));
      navigate('/analysis');
    } catch (err) {
      setLoading(false);
      toast.error(`Error: ${err?.response?.data?.detail || err.message}`);
    }
  };

  return (
    <motion.div
      style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        minHeight: '100vh', padding: '24px'
      }}
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
    >
      <AnimatePresence>
        {loading && <LoadingOverlay />}
      </AnimatePresence>

      <div style={{ maxWidth: '400px', width: '100%', display: 'flex', flexDirection: 'column', gap: '32px' }}>
        <h1 style={{ fontFamily: 'sans-serif', textAlign: 'center', margin: 0, fontWeight: 500, letterSpacing: '-0.02em', fontSize: '24px' }}>
          Deepfake Detection
        </h1>

        <div style={{ display: 'flex', border: '1px solid #ddd', borderRadius: '4px', overflow: 'hidden' }}>
          {['image', 'video'].map(m => (
            <button key={m} onClick={() => { setMode(m); setFile(null); setPreview(null); }}
              style={{
                flex: 1, padding: '12px', border: 'none', cursor: 'pointer',
                background: mode === m ? '#22c55e' : 'transparent',
                color: mode === m ? '#fff' : '#888',
                fontFamily: 'monospace', textTransform: 'uppercase', fontSize: '10px', letterSpacing: '0.1em',
                transition: 'all 0.2s',
              }}
            >
              {m}
            </button>
          ))}
        </div>

        <div {...getRootProps()}
          style={{
            border: `1px ${isDragActive ? 'solid' : 'dashed'} ${isDragActive ? '#22c55e' : '#ccc'}`,
            borderRadius: '4px', height: '240px', display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
            background: isDragActive ? 'rgba(34,197,94,0.05)' : 'transparent',
            transition: 'all 0.2s'
          }}
        >
          <input {...getInputProps()} />
          {file ? (
            <div style={{ textAlign: 'center' }}>
              {preview && <img src={preview} alt="preview" style={{ height: '80px', marginBottom: '16px', borderRadius: '4px' }} />}
              <div style={{ fontFamily: 'monospace', fontSize: '11px', color: '#000' }}>{file.name}</div>
            </div>
          ) : (
            <div style={{ fontFamily: 'monospace', fontSize: '11px', color: '#666', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              Drop {mode} here
            </div>
          )}
        </div>

        <button
          onClick={handleAnalyze} disabled={!file || loading}
          style={{
            padding: '16px', background: file ? '#22c55e' : '#eee', color: file ? '#fff' : '#999',
            border: 'none', borderRadius: '4px', cursor: file ? 'pointer' : 'not-allowed',
            fontFamily: 'monospace', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.2em',
            transition: 'all 0.2s', fontWeight: 600
          }}
        >
          Analyze
        </button>
      </div>
    </motion.div>
  );
}
