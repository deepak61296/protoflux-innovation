import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { FiMail, FiMapPin, FiMessageCircle } from 'react-icons/fi';

export default function Contact() {
  return (
    <div className="page-wrapper">
      <Navbar />
      
      <main className="main-content">
        <section className="section" style={{ minHeight: '70vh', display: 'flex', alignItems: 'center' }}>
          <div className="container">
            <div className="section-header" style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 60px' }}>
              <div className="section-tag">// Get In Touch</div>
              <h1 className="section-title" style={{ fontSize: '3rem' }}>Contact Us</h1>
              <p className="section-subtitle">
                Have questions about a kit or a custom project? Reach out to us below.
              </p>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '30px', justifyContent: 'center' }}>
              <div className="product-card" style={{ padding: '40px', flex: '1', minWidth: '300px', maxWidth: '400px', textAlign: 'center' }}>
                <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'var(--accent-glow)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px', color: 'var(--accent)' }}>
                  <FiMessageCircle size={28} />
                </div>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '12px' }}>WhatsApp</h3>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>Fastest way to reach us for general inquiries and orders.</p>
                <a href="https://wa.me/917973414672" target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                  +91 79734 14672
                </a>
              </div>

              <div className="product-card" style={{ padding: '40px', flex: '1', minWidth: '300px', maxWidth: '400px', textAlign: 'center' }}>
                <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'var(--accent-glow)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px', color: 'var(--accent)' }}>
                  <FiMail size={28} />
                </div>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '12px' }}>Email</h3>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>For business inquiries, collaborations, and extended support.</p>
                <a href="mailto:contact.projectforge@gmail.com" className="btn" style={{ width: '100%', justifyContent: 'center' }}>
                  contact.projectforge@gmail.com
                </a>
              </div>


            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
