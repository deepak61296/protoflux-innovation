import { Link } from 'react-router-dom';
import { FiGithub, FiInstagram, FiMail, FiMessageCircle, FiArrowUpRight } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand */}
          <div className="footer-brand">
            <div className="footer-logo">
              PROTO<span>ZOA</span>
            </div>
            <p className="footer-brand-text">
              Premium hardware project kits for students, makers, and innovators. Built with precision, delivered with care.
            </p>
            <div className="footer-socials">
              <a href="https://wa.me/917973414672" target="_blank" rel="noopener noreferrer" className="footer-social-link" aria-label="WhatsApp">
                <FiMessageCircle size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-col">
            <h4 className="footer-col-title">Quick Links</h4>
            <Link to="/" className="footer-col-link">Home</Link>
            <Link to="/projectkits" className="footer-col-link">Project Kits</Link>
            <a href="https://wa.me/917973414672" target="_blank" rel="noopener noreferrer" className="footer-col-link">
              Contact Us <FiArrowUpRight size={12} />
            </a>
          </div>

          {/* Categories */}
          <div className="footer-col">
            <h4 className="footer-col-title">Categories</h4>
            <Link to="/projectkits" className="footer-col-link">Arduino Kits</Link>
            <Link to="/projectkits" className="footer-col-link">ESP32 Projects</Link>
            <Link to="/projectkits" className="footer-col-link">Drone Kits</Link>
            <Link to="/projectkits" className="footer-col-link">IoT Projects</Link>
          </div>

          {/* Contact */}
          <div className="footer-col">
            <h4 className="footer-col-title">Contact</h4>
            <div className="footer-contact-block">
              <div className="footer-contact-icon">
                <FiMessageCircle size={24} strokeWidth={1.5} />
              </div>
              <div className="footer-contact-details">
                <div className="footer-contact-label">WhatsApp</div>
                <a href="https://wa.me/917973414672" target="_blank" rel="noopener noreferrer" className="footer-contact-value">
                  +91 79734 14672
                </a>
              </div>
            </div>
            
            <div className="footer-contact-block" style={{ marginTop: '24px' }}>
              <div className="footer-contact-icon">
                <FiMail size={24} strokeWidth={1.5} />
              </div>
              <div className="footer-contact-details">
                <div className="footer-contact-label">Email</div>
                <a href="mailto:contact.projectforge@gmail.com" className="footer-contact-value" style={{ textTransform: 'lowercase' }}>
                  contact.projectforge@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            &copy; {new Date().getFullYear()} PROTOZOA. All rights reserved.
          </p>
          <p className="footer-tagline">
            Bringing your ideas to life, one circuit at a time.
          </p>
        </div>
      </div>
    </footer>
  );
}
