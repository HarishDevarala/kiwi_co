import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingBag, Heart, Star, Eye } from 'lucide-react';
import { CartContext } from '../App';
import './ProductCard.css';

const ProductCard = ({ product, onQuickView }) => {
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();
  const [wishlisted, setWishlisted] = useState(false);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1500);
  };

  const handleImageClick = () => {
    navigate(`/product/${product.id}`);
  };

  const handleWishlist = (e) => {
    e.stopPropagation();
    setWishlisted(prev => !prev);
  };

  const handleQuickView = (e) => {
    e.stopPropagation();
    if (onQuickView) onQuickView(product);
  };

  return (
    <div className="pc-card">
      {/* Image Area */}
      <div className="pc-image-wrap" onClick={handleImageClick}>
        <img src={product.image} alt={product.name} className="pc-image" loading="lazy" />

        {/* Badges */}
        <div className="pc-badges">
          <span className="pc-age-badge">{product.category}</span>
          {product.isBestSeller && <span className="pc-bestseller-badge">⭐ Best Seller</span>}
        </div>

        {/* Wishlist */}
        <button
          className={`pc-wishlist-btn ${wishlisted ? 'active' : ''}`}
          onClick={handleWishlist}
          aria-label="Add to wishlist"
        >
          <Heart size={18} fill={wishlisted ? 'currentColor' : 'none'} />
        </button>

        {/* Overlay Actions */}
        <div className="pc-overlay">
          <button className="pc-quick-view-btn" onClick={handleQuickView}>
            <Eye size={16} />
            Quick View
          </button>
        </div>
      </div>

      {/* Info Area */}
      <div className="pc-info">
        <div className="pc-rating">
          <Star size={13} fill="var(--color-gold)" color="var(--color-gold)" />
          <span className="pc-rating-val">{product.rating}</span>
          <span className="pc-rating-count">({product.reviews})</span>
        </div>

        <h3 className="pc-title" onClick={handleImageClick}>{product.name}</h3>

        <div className="pc-footer">
          <span className="pc-price">₹{product.price}</span>
          <button
            className={`pc-cart-btn ${addedFeedback ? 'added' : ''}`}
            onClick={handleAddToCart}
            aria-label="Add to cart"
          >
            {addedFeedback ? '✓' : <ShoppingBag size={17} />}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
