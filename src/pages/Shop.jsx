import React, { useState, useContext, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import { products } from '../data/products';
import { CartContext } from '../App';
import ProductCard from '../components/ProductCard';
import QuickViewModal from '../components/QuickViewModal';
import './Shop.css';

const Shop = () => {
  const { addToCart } = useContext(CartContext);
  const location = useLocation();
  const navigate = useNavigate();
  const queryParams = new URLSearchParams(location.search);
  const initialCategory = queryParams.get('category') || 'All';

  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('popular');
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const categories = ['All', '6M+', '1Y+', '2Y+'];

  useEffect(() => {
    setActiveCategory(initialCategory);
  }, [initialCategory]);

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    navigate(`/shop${cat === 'All' ? '' : `?category=${encodeURIComponent(cat)}`}`);
  };

  const filteredProducts = products
    .filter(p => {
      const matchesCategory =
        activeCategory === 'All' ||
        p.category === activeCategory ||
        (activeCategory !== 'All' && p.category === 'All Ages');
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0);
    });

  return (
    <div className="shop-page">
      <div className="shop-header">
        <div className="container text-center">
          <h1 className="heading-1">Shop Collection</h1>
          <p className="text-lead">Natural goodness for your little one's every stage.</p>
        </div>
      </div>

      <div className="container">
        <div className="shop-layout">
          {/* Sidebar */}
          <aside className="shop-sidebar">
            <div className="filter-group">
              <div className="search-box">
                <Search size={18} className="search-icon" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            <div className="filter-group">
              <h3>Age Group</h3>
              <ul className="category-list">
                {categories.map(cat => (
                  <li key={cat}>
                    <button
                      className={`category-btn ${activeCategory === cat ? 'active' : ''}`}
                      onClick={() => handleCategoryChange(cat)}
                    >
                      {cat === 'All' ? 'All Products' : `${cat} Babies`}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="filter-group">
              <h3>Sort By</h3>
              <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="sort-select">
                <option value="popular">Most Popular</option>
                <option value="rating">Highest Rated</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </aside>

          {/* Main Grid */}
          <div className="shop-main">
            <div className="shop-results-info">
              Showing <strong>{filteredProducts.length}</strong> product{filteredProducts.length !== 1 ? 's' : ''}
            </div>

            {filteredProducts.length === 0 ? (
              <div className="no-results">
                <p>No products found matching your criteria.</p>
                <button
                  className="btn btn-primary"
                  onClick={() => { setSearchQuery(''); handleCategoryChange('All'); }}
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="product-grid">
                {filteredProducts.map(product => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onQuickView={setQuickViewProduct}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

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

export default Shop;
