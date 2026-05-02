import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Minus, Plus, ShoppingBag, Star, ShieldCheck } from 'lucide-react';
import { CartContext } from '../App';
import './QuickViewModal.css';

const QuickViewModal = ({ product, onClose }) => {
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  const handleAddToCart = () => {
    addToCart(product, quantity);
    onClose();
  };

  const handleBuyWhatsApp = () => {
    const message = `Hello Kiwi %26 Co., I would like to buy ${quantity}x ${product.name}.%0A%0ATotal: ₹${product.price * quantity}%0A%0APlease let me know the payment details.`;
    window.open(`https://wa.me/919440037603?text=${message}`, '_blank');
  };

  const handleViewFull = () => {
    onClose();
    navigate(`/product/${product.id}`);
  };

  return (
    <div className="qvm-backdrop" onClick={onClose}>
      <div className="qvm-modal" onClick={e => e.stopPropagation()}>
        {/* Close */}
        <button className="qvm-close" onClick={onClose} aria-label="Close">
          <X size={20} />
        </button>

        <div className="qvm-layout">
          {/* Left – Image */}
          <div className="qvm-image-col">
            <img src={product.image} alt={product.name} className="qvm-image" />
            <div className="qvm-img-badges">
              <span className="pc-age-badge">{product.category}</span>
              {product.isBestSeller && <span className="pc-bestseller-badge">⭐ Best Seller</span>}
            </div>
          </div>

          {/* Right – Details */}
          <div className="qvm-details-col">
            <p className="qvm-category">{product.category} Baby Food</p>
            <h2 className="qvm-title">{product.name}</h2>

            {/* Rating */}
            <div className="qvm-rating">
              {[1,2,3,4,5].map(i => (
                <Star key={i} size={15} fill="var(--color-gold)" color="var(--color-gold)" />
              ))}
              <span className="qvm-rating-text">{product.rating} ({product.reviews} reviews)</span>
            </div>

            <div className="qvm-price">₹{product.price}</div>

            <p className="qvm-desc">{product.description}</p>

            {/* Ingredients preview */}
            {product.ingredients?.length > 0 && (
              <div className="qvm-tags">
                {product.ingredients.map((ing, i) => (
                  <span key={i} className="qvm-tag">{ing}</span>
                ))}
              </div>
            )}

            {/* Quantity */}
            <div className="qvm-qty-row">
              <span className="qvm-qty-label">Qty:</span>
              <div className="qvm-qty-selector">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))}><Minus size={15} /></button>
                <span>{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)}><Plus size={15} /></button>
              </div>
              <span className="qvm-subtotal">= ₹{product.price * quantity}</span>
            </div>

            {/* Actions */}
            <div className="qvm-actions">
              <button className="btn btn-primary qvm-btn" onClick={handleAddToCart}>
                <ShoppingBag size={18} /> Add to Cart
              </button>
              <button className="btn btn-whatsapp qvm-btn" onClick={handleBuyWhatsApp}>
                Buy via WhatsApp
              </button>
            </div>

            {/* Trust badges */}
            <div className="qvm-trust">
              <span><ShieldCheck size={15} color="var(--color-green-dark)" /> Lab Tested</span>
              <span>🌿 No Preservatives</span>
              <span>🚚 Pan India Delivery</span>
            </div>

            <button className="qvm-full-link" onClick={handleViewFull}>
              View Full Product Details →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickViewModal;
