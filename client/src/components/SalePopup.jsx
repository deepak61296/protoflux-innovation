import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiX, FiArrowRight, FiTruck, FiZap } from 'react-icons/fi';

export default function SalePopup() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  const dismiss = () => {
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="sale-popup-overlay" onClick={dismiss}>
      <div className="sale-popup" onClick={(e) => e.stopPropagation()}>
        <button className="sale-popup-close" onClick={dismiss} aria-label="Close">
          <FiX size={20} />
        </button>

        <div className="sale-popup-badge">
          <FiZap size={14} fill="currentColor" /> ON SALE
        </div>

        <h2 className="sale-popup-title">
          Grab your project kit at<br/>the <span>best prices!</span>
        </h2>

        <p className="sale-popup-text">
          Limited-time offer! Don't miss out on<br/>premium hardware project kits.
        </p>

        <div className="sale-popup-highlight">
          <FiTruck size={18} style={{ flexShrink: 0 }} />
          <span>
            Free on-campus delivery for<br/>CU students!
          </span>
        </div>

        <Link to="/projectkits" className="sale-popup-btn" onClick={dismiss}>
          EXPLORE PROJECT KITS <FiArrowRight size={18} />
        </Link>
      </div>
    </div>
  );
}
