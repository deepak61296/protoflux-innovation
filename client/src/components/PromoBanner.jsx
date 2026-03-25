import { useState, useEffect } from 'react';
import { FiArrowRight } from 'react-icons/fi';
import { BsPrinterFill } from 'react-icons/bs';
import api from '../api/api';

export default function PromoBanner() {
  const [settings, setSettings] = useState(null);

  useEffect(() => {
    api.get('/settings')
      .then(res => setSettings(res.data))
      .catch(err => console.error('Failed to load settings:', err));
  }, []);

  useEffect(() => {
    if (settings && settings.promo_banner_active === 'true') {
      document.body.classList.add('has-banner');
    } else {
      document.body.classList.remove('has-banner');
    }
  }, [settings]);

  if (!settings || settings.promo_banner_active !== 'true') return null;

  return (
    <div className="promo-banner">
      <div className="promo-container">
        <div className="promo-brand">
          <div className="promo-icon-box">
            <BsPrinterFill size={18} />
          </div>
          <div className="promo-text-group">
            <div style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
              <span className="promo-text-bold">PRINTEASE</span>
              <div className="live-indicator">
                <span className="led-dot"></span> Live at <span style={{color: '#dc2626'}}>CU</span>
              </div>
            </div>
            <span className="promo-subtext">Making campus printing hassle-free</span>
          </div>
        </div>
        <a href="https://printease.online" target="_blank" rel="noopener noreferrer" className="promo-btn">
          TRY NOW <FiArrowRight size={14} />
        </a>
      </div>
    </div>
  );
}
