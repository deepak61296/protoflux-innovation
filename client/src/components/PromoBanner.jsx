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
          <span className="promo-text-bold">PRINTEASE</span>
        </div>
        <span className="promo-text">{settings.promo_banner_text || "Introducing PrintEase in CU! Buy a project kit from us and get a free print redeem code!"}</span>
        <span className="promo-subtext">Making campus print simplified</span>
        <a href="https://printease.co" target="_blank" rel="noopener noreferrer" className="promo-btn">
          TRY NOW <FiArrowRight size={14} />
        </a>
      </div>
    </div>
  );
}
