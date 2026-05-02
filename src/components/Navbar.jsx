import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Heart, Menu, Search, X } from 'lucide-react';
import { CartContext } from '../App';
import CartPopup from './CartPopup';

const Navbar = () => {
  const { cart, isCartOpen, setIsCartOpen } = useContext(CartContext);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const cartItemsCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <>
      <nav className="navbar">
        <div className="container">
          <Link to="/" className="nav-brand">
            <span style={{color: 'var(--color-green-dark)'}}>Kiwi</span> & Co.
          </Link>

          <div className={`nav-links ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
            <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="nav-link">Home</Link>
            <Link to="/shop" onClick={() => setIsMobileMenuOpen(false)} className="nav-link">Shop</Link>
            <Link to="/about" onClick={() => setIsMobileMenuOpen(false)} className="nav-link">Our Story</Link>
            <Link to="/guide" onClick={() => setIsMobileMenuOpen(false)} className="nav-link">Nutrition Guide</Link>
            <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)} className="nav-link">Contact</Link>
          </div>

          <div className="nav-actions">
            <button className="icon-btn" aria-label="Search">
              <Search size={20} />
            </button>
            <button className="icon-btn" aria-label="Wishlist">
              <Heart size={20} />
            </button>
            <button className="icon-btn" aria-label="Cart" onClick={() => setIsCartOpen(true)}>
              <ShoppingBag size={20} />
              {cartItemsCount > 0 && <span className="badge">{cartItemsCount}</span>}
            </button>
            <button className="icon-btn mobile-menu-btn" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      <CartPopup isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} cart={cart} />
    </>
  );
};

export default Navbar;
