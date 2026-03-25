import { FiShoppingCart } from 'react-icons/fi';
import { HiOutlineLightningBolt } from 'react-icons/hi';

const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER || '917973414672';

export default function ProductCard({ product, style }) {
  const {
    name,
    description,
    price,
    original_price,
    discount_percent,
    is_limited_offer,
    is_sale,
    stock_left,
    image_url,
    category,
  } = product;

  const currentPrice = Math.round(parseFloat(price));
  const crossedPrice = original_price ? Math.round(parseFloat(original_price)) : null;

  const whatsappMessage = encodeURIComponent(
    `Hey! I'd like to order: *${name}* (₹${currentPrice})\n\nPlease let me know the details!`
  );
  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`;

  return (
    <div className="product-card" style={style}>
      <div className="product-card-image">
        {image_url ? (
          <img src={image_url} alt={name} loading="lazy" />
        ) : (
          <div className="product-card-placeholder">
            <FiShoppingCart size={48} />
          </div>
        )}
        <div className="product-card-badges">
          {is_sale && (
            <span className="badge badge-sale" style={{ background: 'linear-gradient(90deg, #ef4444, #dc2626)', color: 'white', border: 'none', padding: '6px 14px', fontSize: '0.8rem', letterSpacing: '2px', fontWeight: '800', boxShadow: '0 4px 10px rgba(239, 68, 68, 0.4)' }}>SALE</span>
          )}
          {discount_percent > 0 && !is_sale && (
            <span className="badge badge-discount">SALE</span>
          )}
          {stock_left && stock_left > 0 && (
            <span className="badge badge-sale" style={{ background: '#ef4444', color: 'white', border: 'none', padding: '4px 10px', fontSize: '0.75rem', fontWeight: 'bold' }}>
              Only {stock_left} left in stock!
            </span>
          )}
          {is_limited_offer && (
            <span className="badge badge-limited">
              <HiOutlineLightningBolt size={12} />
              Limited
            </span>
          )}
        </div>
      </div>

      <div className="product-card-body">
        <h3 className="product-card-name" style={{ marginBottom: '4px' }}>{name}</h3>
        {category && (
          <div style={{ display: 'inline-block', border: '1px solid #a855f7', color: '#a855f7', padding: '2px 8px', borderRadius: '4px', fontSize: '0.75rem', marginBottom: '12px', fontWeight: '600', letterSpacing: '0.5px' }}>
            {category}
          </div>
        )}
        {description && description !== 'undefined' && (
          <p className="product-card-desc">{description}</p>
        )}
        <div className="product-card-pricing">
          <span className="product-card-price">₹{currentPrice}</span>
          {crossedPrice && parseFloat(crossedPrice) > parseFloat(currentPrice) && (
            <span className="product-card-original-price" style={{ color: '#ef4444', textDecoration: 'line-through', fontWeight: '600' }}>
              ₹{crossedPrice}
            </span>
          )}
        </div>
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="product-card-btn"
        >
          <FiShoppingCart size={16} />
          Order Now
        </a>
      </div>
    </div>
  );
}
