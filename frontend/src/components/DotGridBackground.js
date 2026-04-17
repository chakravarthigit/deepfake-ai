'use client';
import { useRef, useEffect, useCallback, useMemo, useState } from 'react';
import { useTheme } from '../ThemeContext';

const throttle = (func, limit) => {
  let lastCall = 0;
  return function (...args) {
    const now = performance.now();
    if (now - lastCall >= limit) {
      lastCall = now;
      func.apply(this, args);
    }
  };
};

function hexToRgb(hex) {
  const m = hex.match(/^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i);
  if (!m) return { r: 0, g: 0, b: 0 };
  return {
    r: parseInt(m[1], 16),
    g: parseInt(m[2], 16),
    b: parseInt(m[3], 16)
  };
}

function getThemeColors(isDark) {
  if (isDark) {
    return {
      baseColor: '#1a1a1a',
      activeColor: '#3d5a4a'
    };
  }
  return {
    baseColor: '#e8e8e8',
    activeColor: '#4a8a5a'
  };
}

const DotGrid = ({
  dotSize = 3,
  gap = 24,
  proximity = 120,
  className = '',
  style
}) => {
  const { isDark } = useTheme();
  const [colors] = useState(() => getThemeColors(isDark));
  const wrapperRef = useRef(null);
  const canvasRef = useRef(null);
  const dotsRef = useRef([]);

  const baseRgb = useMemo(() => hexToRgb(colors.baseColor), [colors.baseColor]);
  const activeRgb = useMemo(() => hexToRgb(colors.activeColor), [colors.activeColor]);

  const circlePath = useMemo(() => {
    if (typeof window === 'undefined' || !window.Path2D) return null;
    const p = new window.Path2D();
    p.arc(0, 0, dotSize / 2, 0, Math.PI * 2);
    return p;
  }, [dotSize]);

  const buildGrid = useCallback(() => {
    const wrap = wrapperRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;

    const { width, height } = wrap.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    const ctx = canvas.getContext('2d');
    if (ctx) ctx.scale(dpr, dpr);

    const cols = Math.floor((width + gap) / (dotSize + gap));
    const rows = Math.floor((height + gap) / (dotSize + gap));
    const cell = dotSize + gap;

    const gridW = cell * cols - gap;
    const gridH = cell * rows - gap;

    const extraX = width - gridW;
    const extraY = height - gridH;

    const startX = extraX / 2 + dotSize / 2;
    const startY = extraY / 2 + dotSize / 2;

    const dots = [];
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const cx = startX + x * cell;
        const cy = startY + y * cell;
        dots.push({ cx, cy, xOffset: 0, yOffset: 0, targetX: 0, targetY: 0 });
      }
    }
    dotsRef.current = dots;
  }, [dotSize, gap]);

  useEffect(() => {
    if (!circlePath) return;

    let rafId;
    const proxSq = proximity * proximity;

    const animate = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      for (const dot of dotsRef.current) {
        dot.xOffset += (dot.targetX - dot.xOffset) * 0.1;
        dot.yOffset += (dot.targetY - dot.yOffset) * 0.1;
        dot.targetX *= 0.95;
        dot.targetY *= 0.95;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const mouseX = parseFloat(canvas.dataset.mouseX) || canvas.width / 2;
      const mouseY = parseFloat(canvas.dataset.mouseY) || canvas.height / 2;

      for (const dot of dotsRef.current) {
        const ox = dot.cx + dot.xOffset;
        const oy = dot.cy + dot.yOffset;
        const dx = dot.cx - mouseX;
        const dy = dot.cy - mouseY;
        const distSq = dx * dx + dy * dy;

        let fillColor = colors.baseColor;
        if (distSq <= proxSq) {
          const dist = Math.sqrt(distSq);
          const t = 1 - dist / proximity;
          const r = Math.round(baseRgb.r + (activeRgb.r - baseRgb.r) * t);
          const g = Math.round(baseRgb.g + (activeRgb.g - baseRgb.g) * t);
          const b = Math.round(baseRgb.b + (activeRgb.b - baseRgb.b) * t);
          fillColor = `rgb(${r},${g},${b})`;
        }

        ctx.save();
        ctx.translate(ox, oy);
        ctx.fillStyle = fillColor;
        ctx.fill(circlePath);
        ctx.restore();
      }

      rafId = requestAnimationFrame(animate);
    };

    animate();
    return () => cancelAnimationFrame(rafId);
  }, [proximity, colors.baseColor, activeRgb, baseRgb, circlePath]);

  useEffect(() => {
    buildGrid();
    let ro = null;
    if ('ResizeObserver' in window) {
      ro = new ResizeObserver(buildGrid);
      wrapperRef.current && ro.observe(wrapperRef.current);
    } else {
      window.addEventListener('resize', buildGrid);
    }
    return () => {
      if (ro) ro.disconnect();
      else window.removeEventListener('resize', buildGrid);
    };
  }, [buildGrid]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      canvas.dataset.mouseX = (e.clientX - rect.left).toString();
      canvas.dataset.mouseY = (e.clientY - rect.top).toString();

      const mouseX = parseFloat(canvas.dataset.mouseX);
      const mouseY = parseFloat(canvas.dataset.mouseY);

      for (const dot of dotsRef.current) {
        const dx = dot.cx - mouseX;
        const dy = dot.cy - mouseY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < proximity) {
          const force = (proximity - dist) / proximity;
          dot.targetX = -dx * force * 0.3;
          dot.targetY = -dy * force * 0.3;
        }
      }
    };

    const throttledMove = throttle(handleMouseMove, 16);
    window.addEventListener('mousemove', throttledMove, { passive: true });

    return () => {
      window.removeEventListener('mousemove', throttledMove);
    };
  }, [proximity]);

  return (
    <div 
      className={`dot-grid-background ${className}`} 
      style={{ 
        position: 'fixed', 
        inset: 0, 
        zIndex: 0, 
        pointerEvents: 'none',
        overflow: 'hidden',
        ...style 
      }}
    >
      <div ref={wrapperRef} style={{ width: '100%', height: '100%', position: 'relative' }}>
        <canvas 
          ref={canvasRef} 
          style={{ 
            position: 'absolute', 
            inset: 0, 
            width: '100%', 
            height: '100%' 
          }} 
        />
      </div>
    </div>
  );
};

export default DotGrid;
