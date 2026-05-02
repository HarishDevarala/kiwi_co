import React, { useState, useContext, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, ShieldCheck, Heart, ArrowLeft, Minus, Plus, ShoppingBag } from 'lucide-react';
import { products } from '../data/products';
import { CartContext } from '../App';
import ProductCard from '../components/ProductCard';
import QuickViewModal from '../components/QuickViewModal';
import './ProductDetail.css';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);

  const product = products.find(p => p.id === id);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('benefits');
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setQuantity(1);
    setActiveTab('benefits');
  }, [id]);

  if (!product) {
    return (
      <div className="container" style={{ padding: '100px 0', textAlign: 'center' }}>
        <div style={{ fontSize: '4rem', marginBottom: '16px' }}>🧸</div>
        <h2>Product not found</h2>
        <p style={{ color: 'var(--color-text-light)', marginBottom: '32px' }}>
          This product may have been removed or the link is incorrect.
        </p>
        <button className="btn btn-primary" onClick={() => navigate('/shop')}>
          Browse All Products
        </button>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1800);
  };

  const handleWhatsAppBuy = () => {
    const msg = `Hello Kiwi %26 Co.%2C I would like to buy ${quantity}x ${encodeURIComponent(product.name)}.%0A%0ATotal%3A %E2%82%B9${product.price * quantity}%0A%0APlease let me know the payment details.`;
    window.open(`https://wa.me/919440037603?text=${msg}`, '_blank');
  };

  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  return (
    <div className="product-detail-page">
      <div className="container">
        {/* Breadcrumb / Back */}
        <nav className="pd-breadcrumb">
          <button onClick={() => navigate('/shop')} className="pd-back-btn">
            <ArrowLeft size={16} /> Shop
          </button>
          <span className="pd-breadcrumb-sep">/</span>
          <span className="pd-breadcrumb-current">{product.name}</span>
        </nav>

        {/* Main grid */}
        <div className="pd-grid">
          {/* Image col */}
          <div className="pd-image-col fade-up">
            <div className="pd-image-wrap">
              <img src={product.image} alt={product.name} className="pd-main-image" />
              {product.isBestSeller && (
                <div className="pd-image-badge">⭐ Best Seller</div>
              )}
            </div>

            {/* Trust strip under image */}
            <div className="pd-trust-strip">
              <div className="pd-trust-item">
                <ShieldCheck size={18} color="var(--color-green-dark)" />
                <span>Lab Tested</span>
              </div>
              <div className="pd-trust-item">
                <Heart size={18} color="var(--color-pink-dark)" />
                <span>100% Natural</span>
              </div>
              <div className="pd-trust-item">
                <span>🚚</span>
                <span>Pan India</span>
              </div>
              <div className="pd-trust-item">
                <span>🌿</span>
                <span>No Preservatives</span>
              </div>
            </div>
          </div>

          {/* Info col */}
          <div className="pd-info-col fade-up" style={{ animationDelay: '0.12s' }}>
            <div className="pd-category-tag">{product.category} Baby Food</div>
            <h1 className="pd-title">{product.name}</h1>

            {/* Rating */}
            <div className="pd-rating">
              {[1, 2, 3, 4, 5].map(i => (
                <Star
                  key={i}
                  size={17}
                  fill={i <= Math.round(product.rating) ? 'var(--color-gold)' : 'none'}
                  color="var(--color-gold)"
                />
              ))}
              <span className="pd-rating-num">{product.rating}</span>
              <span className="pd-rating-count">({product.reviews} Mother Reviews)</span>
            </div>

            <div className="pd-price">₹{product.price}</div>
            <p className="pd-description">{product.description}</p>

            {/* Benefits quick pills */}
            {product.benefits?.length > 0 && (
              <div className="pd-benefit-pills">
                {product.benefits.map((b, i) => (
                  <span key={i} className="pd-benefit-pill">✓ {b}</span>
                ))}
              </div>
            )}

            {/* Quantity + Add to cart */}
            <div className="pd-purchase-row">
              <div className="pd-qty">
                <button
                  className="pd-qty-btn"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  aria-label="Decrease quantity"
                >
                  <Minus size={16} />
                </button>
                <span className="pd-qty-num">{quantity}</span>
                <button
                  className="pd-qty-btn"
                  onClick={() => setQuantity(quantity + 1)}
                  aria-label="Increase quantity"
                >
                  <Plus size={16} />
                </button>
              </div>

              <button
                className={`btn btn-primary pd-add-btn ${addedFeedback ? 'added' : ''}`}
                onClick={handleAddToCart}
              >
                {addedFeedback ? (
                  <><span>✓</span> Added!</>
                ) : (
                  <><ShoppingBag size={18} /> Add to Cart</>
                )}
              </button>
            </div>

            {/* WhatsApp */}
            <button className="btn btn-whatsapp pd-wa-btn" onClick={handleWhatsAppBuy}>
              Buy via WhatsApp — ₹{product.price * quantity}
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="pd-tabs-section fade-up">
          <div className="pd-tabs-header">
            {['benefits', 'ingredients', 'preparation'].map(tab => (
              <button
                key={tab}
                className={`pd-tab ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab === 'benefits' ? '✨ Benefits' : tab === 'ingredients' ? '🌿 Ingredients' : '👩‍🍳 How to Prepare'}
              </button>
            ))}
          </div>
          <div className="pd-tabs-content">
            {activeTab === 'benefits' && (
              <ul className="pd-benefits-list">
                {product.benefits.map((b, i) => (
                  <li key={i}>
                    <ShieldCheck size={18} color="var(--color-green-dark)" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}
            {activeTab === 'ingredients' && (
              <div className="pd-ingredients-grid">
                {product.ingredients.map((ing, i) => (
                  <div key={i} className="pd-ingredient-chip">
                    <span className="pd-ing-icon">🌱</span>
                    {ing}
                  </div>
                ))}
              </div>
            )}
            {activeTab === 'preparation' && (
              <div className="pd-prep-steps">
                <div className="pd-prep-step">
                  <div className="pd-step-num">1</div>
                  <p>Add <strong>2 tablespoons</strong> of {product.name} to a clean bowl.</p>
                </div>
                <div className="pd-prep-step">
                  <div className="pd-step-num">2</div>
                  <p>Add <strong>1 cup of warm water or milk</strong> and whisk well to avoid lumps.</p>
                </div>
                <div className="pd-prep-step">
                  <div className="pd-step-num">3</div>
                  <p>Cook on a <strong>low flame for 5–7 minutes</strong>, stirring continuously.</p>
                </div>
                <div className="pd-prep-step">
                  <div className="pd-step-num">4</div>
                  <p>Let it <strong>cool to a warm temperature</strong> before feeding your little one.</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="pd-related-section">
            <h2 className="pd-related-title">You May Also Like</h2>
            <div className="product-grid">
              {relatedProducts.map(p => (
                <ProductCard
                  key={p.id}
                  product={p}
                  onQuickView={setQuickViewProduct}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Quick View for related products */}
      {quickViewProduct && (
        <QuickViewModal
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
        />
      )}
    </div>
  );
};

export default ProductDetail;
