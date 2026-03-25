import Navbar from '../components/Navbar';
import ProductGrid from '../components/ProductGrid';
import { FiCpu } from 'react-icons/fi';
import Footer from '../components/Footer';

export default function ProjectKits() {
  return (
    <>
      <Navbar />
      <div style={{ paddingTop: 'var(--nav-height)' }}>
        <section className="section">
          <div className="container">
            <div className="section-header">
              <div className="section-tag">// All Kits</div>
              <h2 className="section-title">Explore Our Ready-to-Use Project Kits</h2>
              <p className="section-subtitle">
                Browse our complete collection of Arduino, ESP32, Raspberry Pi & IoT project kits.
              </p>
            </div>
            <ProductGrid />
            
            <div style={{ marginTop: '80px', padding: '40px', background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)', textAlign: 'center', border: '1px solid var(--border)', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: '-100px', right: '-100px', width: '300px', height: '300px', background: 'var(--accent-glow-strong)', filter: 'blur(80px)', zIndex: 0, borderRadius: '50%' }}></div>
              <div style={{ position: 'relative', zIndex: 1 }}>
                <h3 style={{ fontSize: '2rem', marginBottom: '16px', letterSpacing: '-0.5px' }}>Didn't find what you wanted?</h3>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '32px', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto 32px' }}>
                  We specialize in building custom hardware, IoT, and robotics projects tailored precisely to your requirements. 
                </p>
                <a 
                  href={`https://wa.me/${import.meta.env.VITE_WHATSAPP_NUMBER || '917973414672'}?text=${encodeURIComponent('Hey PROTOZOA! I didn\'t find the kit I needed. I want to build a custom project. Here are my requirements:')}`}
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="btn btn-primary btn-lg"
                  style={{ padding: '16px 32px', fontSize: '1.1rem' }}
                >
                  <FiCpu size={20} /> Make Custom Project
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
}
