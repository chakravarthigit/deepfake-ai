import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">
        <div className="navbar-logo-icon">🔍</div>
        DeepShield AI
      </Link>
      <ul className="navbar-links">
        <li><a href="#features">Features</a></li>
        <li><a href="#how">How It Works</a></li>
        <li><a href="#cta">About</a></li>
      </ul>
      <Link to="/detect" className="btn-primary" style={{ padding: '10px 24px', fontSize: '13px' }}>
        Try Now →
      </Link>
    </nav>
  );
}
