import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { FiCpu, FiMessageCircle, FiCheckCircle } from 'react-icons/fi';

const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER || '917973414672';

export default function CustomProjects() {
  const whatsappMessage = encodeURIComponent(
    'Hey PROTOZOA! I have an idea for a custom hardware project and would love to discuss the details with you.'
  );
  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`;

  return (
    <div className="page-wrapper">
      <Navbar />
      
      <main className="main-content">
        <section className="hero" style={{ minHeight: '60vh', paddingBottom: '40px' }}>
          <div className="container" style={{ position: 'relative', zIndex: 2 }}>
            <div className="hero-content" style={{ maxWidth: '800px', margin: '0 auto' }}>
              <div className="hero-tagline" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
                <FiCpu size={18} />
                CUSTOM HARDWARE DEVELOPMENT
              </div>
              <h1 className="hero-title" style={{ fontSize: 'clamp(2.5rem, 6vw, 4rem)' }}>
                Your Vision. <br />
                <span className="text-gradient">Our Expertise.</span>
              </h1>
              <p className="hero-subtitle" style={{ fontSize: '1.2rem', marginBottom: '40px' }}>
                From final year college submissions to industrial prototypes. We build reliable, high-quality custom electronics, IoT, and robotics projects tailored exactly to your requirements.
              </p>
              
              <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap' }}>
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-lg" style={{ padding: '16px 32px' }}>
                  <FiMessageCircle size={20} />
                  Discuss Your Project on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="section bg-secondary">
          <div className="container">
            <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto', padding: '60px 0' }}>
              <h2 className="section-title" style={{ marginBottom: '40px', fontSize: '2.5rem' }}>Why Choose Us for Custom Projects?</h2>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '30px', textAlign: 'left' }}>
                <div className="product-card" style={{ padding: '30px', background: 'var(--bg-card)' }}>
                  <FiCheckCircle size={40} color="var(--accent)" style={{ marginBottom: '20px' }} />
                  <h3 style={{ fontSize: '1.3rem', marginBottom: '12px' }}>500+ Projects Delivered</h3>
                  <p style={{ color: 'var(--text-secondary)' }}>We have successfully built and delivered over 500 custom hardware projects for students, hobbyists, and professionals.</p>
                </div>
                
                <div className="product-card" style={{ padding: '30px', background: 'var(--bg-card)' }}>
                  <FiCheckCircle size={40} color="var(--accent)" style={{ marginBottom: '20px' }} />
                  <h3 style={{ fontSize: '1.3rem', marginBottom: '12px' }}>End-to-End Support</h3>
                  <p style={{ color: 'var(--text-secondary)' }}>We don't just hand over hardware. We provide circuit diagrams, code explanations, and documentation to help you understand your build.</p>
                </div>

                <div className="product-card" style={{ padding: '30px', background: 'var(--bg-card)' }}>
                  <FiCheckCircle size={40} color="var(--accent)" style={{ marginBottom: '20px' }} />
                  <h3 style={{ fontSize: '1.3rem', marginBottom: '12px' }}>Rapid Prototyping</h3>
                  <p style={{ color: 'var(--text-secondary)' }}>Got a tight deadline? Our experienced engineers can rapid-prototype your design and ship it to you securely on time.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
