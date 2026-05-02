import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Heart, Star, ArrowRight } from 'lucide-react';
import { products } from '../data/products';
import { CartContext } from '../App';
import ProductCard from '../components/ProductCard';
import QuickViewModal from '../components/QuickViewModal';
import './Home.css';

const Home = () => {
  const { addToCart } = useContext(CartContext);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const bestSellers = products.filter(p => p.isBestSeller).slice(0, 4);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container hero-container">
          <div className="hero-content fade-up">
            <h1 className="heading-1">Every Spoonful Made With Mother's Love</h1>
            <p className="text-lead hero-subtitle">
              Natural baby foods crafted for growing little ones — safe, nutritious, and trusted by parents.
            </p>
            <div className="hero-actions">
              <Link to="/shop" className="btn btn-primary">
                Shop Now <ArrowRight size={18} />
              </Link>
              <button
                className="btn btn-secondary"
                onClick={() => window.open('https://wa.me/919440037603?text=Hello%20Kiwi%20%26%20Co.%2C%20I%20would%20like%20to%20know%20more%20about%20your%20products.', '_blank')}
              >
                Order on WhatsApp
              </button>
            </div>

            <div className="trust-badges mt-8">
              <div className="trust-badge">
                <ShieldCheck size={24} color="var(--color-green-dark)" />
                <span>Lab Tested</span>
              </div>
              <div className="trust-badge">
                <Heart size={24} color="var(--color-pink-dark)" />
                <span>Mom Approved</span>
              </div>
              <div className="trust-badge">
                <Star size={24} color="var(--color-gold)" />
                <span>100% Natural</span>
              </div>
            </div>
          </div>

          <div className="hero-image-wrapper fade-up" style={{ animationDelay: '0.2s' }}>
            <img
              src="/images/hero_mother_feeding_baby_1777655285744.png"
              alt="Happy mother feeding her baby"
              className="hero-image"
            />
            <div className="floating-card">
              <div className="floating-card-icon">🌟</div>
              <div>
                <strong>Trusted by</strong>
                <span>10,000+ Mothers</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Best Sellers Section */}
      <section className="section-padding best-sellers">
        <div className="container">
          <div className="section-header text-center fade-up">
            <h2 className="heading-2">Loved by Little Ones</h2>
            <p className="text-lead">Our most popular, nutrient-rich mixes for your baby.</p>
          </div>

          <div className="product-grid">
            {bestSellers.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={setQuickViewProduct}
              />
            ))}
          </div>

          <div className="text-center mt-8">
            <Link to="/shop" className="btn btn-secondary">View All Products</Link>
          </div>
        </div>
      </section>

      {/* Why Parents Trust Us */}
      <section className="section-padding why-trust-us">
        <div className="container">
          <div className="trust-grid">
            <div className="trust-image-col fade-up">
              <img src="/images/lifestyle_toddler_eating_1777655318503.png" alt="Healthy toddler eating" className="trust-main-image" />
            </div>
            <div className="trust-content-col fade-up" style={{ animationDelay: '0.2s' }}>
              <h2 className="heading-2 mb-6">Why Parents Trust Kiwi &amp; Co.</h2>
              <div className="features-list">
                <div className="feature-item">
                  <div className="feature-icon"><ShieldCheck size={24} /></div>
                  <div>
                    <h4>Lab Tested Safety</h4>
                    <p>Every batch is rigorously tested for heavy metals, pesticides, and nutritional value.</p>
                  </div>
                </div>
                <div className="feature-item">
                  <div className="feature-icon" style={{ background: 'var(--color-pink)' }}><Heart size={24} color="var(--color-pink-dark)" /></div>
                  <div>
                    <h4>Homemade Taste</h4>
                    <p>Crafted in small batches with traditional recipes to retain that mother's touch.</p>
                  </div>
                </div>
                <div className="feature-item">
                  <div className="feature-icon" style={{ background: 'var(--color-beige)' }}><Star size={24} color="var(--color-gold)" /></div>
                  <div>
                    <h4>100% Natural Ingredients</h4>
                    <p>No preservatives, no added sugar, no artificial colors. Just pure nature.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Shop By Age */}
      <section className="section-padding shop-by-age">
        <div className="container">
          <div className="section-header text-center fade-up">
            <h2 className="heading-2">Nutrition for Every Stage</h2>
          </div>

          <div className="age-categories">
            <Link to="/shop?category=6M%2B" className="age-card fade-up">
              <div className="age-circle">6M+</div>
              <h3>First Foods</h3>
              <p>Gentle on tiny tummies</p>
            </Link>
            <Link to="/shop?category=1Y%2B" className="age-card fade-up" style={{ animationDelay: '0.1s' }}>
              <div className="age-circle" style={{ background: 'var(--color-pink)' }}>1Y+</div>
              <h3>Toddler Growth</h3>
              <p>Nutrient dense mixes</p>
            </Link>
            <Link to="/shop?category=2Y%2B" className="age-card fade-up" style={{ animationDelay: '0.2s' }}>
              <div className="age-circle" style={{ background: 'var(--color-gold)', color: 'var(--color-white)' }}>2Y+</div>
              <h3>Active Kids</h3>
              <p>Energy packed meals</p>
            </Link>
          </div>
        </div>
      </section>

      {/* Subscription CTA */}
      <section className="section-padding subscription-section">
        <div className="container">
          <div className="subscription-box fade-up">
            <div className="subscription-content">
              <h2 className="heading-2 text-white">Never Run Out of Goodness</h2>
              <p className="text-white mb-6" style={{ opacity: 0.9 }}>
                Join our monthly nutrition subscription. Get fresh, handmade baby food delivered to your door.
              </p>
              <button className="btn btn-secondary">Explore Subscriptions</button>
            </div>
          </div>
        </div>
      </section>

      {/* Quick View Modal */}
      {quickViewProduct && (
        <QuickViewModal
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
        />
      )}
    </div>
  );
};

export default Home;
