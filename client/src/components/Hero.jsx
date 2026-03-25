import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowDown, FiExternalLink, FiShoppingCart } from 'react-icons/fi';

export default function Hero() {
  const cursorRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (cursorRef.current) {
        cursorRef.current.style.left = `${e.clientX + 15}px`;
        cursorRef.current.style.top = `${e.clientY + 15}px`;
      }
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const scrollToProducts = () => {
    const el = document.getElementById('products');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero">
      {/* Floating Shapes */}
      <div className="hero-shape hero-shape-1" />
      <div className="hero-shape hero-shape-2" />
      <div className="hero-shape hero-shape-3" />
      <div className="hero-shape hero-shape-4" />

      {/* Cursor follower */}
      <div className="hero-cursor" ref={cursorRef}>
        <svg viewBox="0 0 24 24">
          <path d="M5.3 3.7l3.8 16.3 3.3-6.8 6.8-3.3z" />
        </svg>
      </div>

      <div className="hero-content">
        <h1 className="hero-title" style={{ fontSize: 'clamp(2.5rem, 8vw, 6.5rem)', letterSpacing: '-1px' }}>
          <span className="hero-title-fill">FROM IDEA </span>
          <span className="hero-title-outline">TO REALITY</span>
        </h1>

        <p className="hero-tagline">
          Experience innovation. Providing both premium software and hardware solutions.
        </p>

        <div className="hero-subtitle-box">
          Premium full-stack & IoT projects, built to perfection.
          <br />
          <strong>React • Node.js • Arduino • ESP32</strong>
        </div>

        <div className="hero-buttons">
          <button className="btn btn-primary" onClick={scrollToProducts}>
            <FiArrowDown size={16} />
            View Projects
          </button>
          <a
            href="https://wa.me/917453034190?text=Hey! I'm interested in your hardware projects."
            target="_blank"
            rel="noopener noreferrer"
            className="btn"
          >
            <FiExternalLink size={16} />
            Contact Us
          </a>
          <Link 
            to="/projectkits"
            className="btn btn-primary" 
            style={{ padding: '16px 32px', fontSize: '1.2rem', fontWeight: '800', background: '#0a0a0a', color: '#00ff88', border: '2px solid #00ff88', boxShadow: '4px 4px 0 #00ff88' }}
          >
            <FiShoppingCart size={20} />
            BUY PROJECTS
          </Link>
        </div>
      </div>
    </section>
  );
}
