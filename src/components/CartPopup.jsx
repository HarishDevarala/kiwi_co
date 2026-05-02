import React, { useContext } from 'react';
import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import { CartContext } from '../App';

const CartPopup = ({ isOpen, onClose, cart }) => {
  const { updateQuantity, removeFromCart } = useContext(CartContext);
  
  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleWhatsAppCheckout = () => {
    if (cart.length === 0) return;
    
    let message = "Hello Kiwi & Co., I would like to place an order:%0A%0A";
    cart.forEach(item => {
      message += `- ${item.name} (x${item.quantity}) - ₹${item.price * item.quantity}%0A`;
    });
    message += `%0ATotal: ₹${total}%0A%0APlease let me know the payment details.`;
    
    window.open(`https://wa.me/919440037603?text=${message}`, '_blank');
  };

  return (
    <>
      <div className={`cart-overlay ${isOpen ? 'open' : ''}`} onClick={onClose} />
      <div className={`cart-popup ${isOpen ? 'open' : ''}`}>
        <div className="cart-header">
          <h3>Your Cart</h3>
          <button className="icon-btn" onClick={onClose}><X size={24} /></button>
        </div>

        <div className="cart-items">
          {cart.length === 0 ? (
            <div className="cart-empty">
              <ShoppingBag size={48} color="var(--color-text-light)" />
              <p>Your cart is empty.</p>
              <button className="btn btn-primary" onClick={onClose} style={{marginTop: '16px'}}>Shop Now</button>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.name} className="cart-item-image" />
                <div className="cart-item-details">
                  <h4>{item.name}</h4>
                  <p className="cart-item-price">₹{item.price}</p>
                  
                  <div className="cart-item-actions">
                    <div className="quantity-selector">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)}><Minus size={14} /></button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)}><Plus size={14} /></button>
                    </div>
                    <button className="remove-btn" onClick={() => removeFromCart(item.id)}>Remove</button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="cart-footer">
            <div className="cart-total">
              <span>Subtotal</span>
              <span>₹{total}</span>
            </div>
            <p className="cart-taxes-note">Taxes and shipping calculated at checkout.</p>
            <button className="btn btn-whatsapp w-full" onClick={handleWhatsAppCheckout}>
              Checkout via WhatsApp
            </button>
          </div>
        )}
      </div>

      <style>{`
        .cart-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0,0,0,0.5);
          backdrop-filter: blur(4px);
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.3s ease;
          z-index: 1001;
        }
        .cart-overlay.open {
          opacity: 1;
          pointer-events: auto;
        }
        
        .cart-popup {
          position: fixed;
          top: 0;
          right: -400px;
          bottom: 0;
          width: 100%;
          max-width: 400px;
          background: var(--color-white);
          z-index: 1002;
          transition: right 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          display: flex;
          flex-direction: column;
          box-shadow: var(--shadow-lg);
        }
        .cart-popup.open {
          right: 0;
        }
        
        .cart-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 24px;
          border-bottom: 1px solid rgba(0,0,0,0.05);
        }
        .cart-header h3 {
          font-size: 1.25rem;
          margin: 0;
        }
        
        .cart-items {
          flex: 1;
          overflow-y: auto;
          padding: 24px;
        }
        
        .cart-empty {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          height: 100%;
          color: var(--color-text-light);
          gap: 16px;
        }
        
        .cart-item {
          display: flex;
          gap: 16px;
          margin-bottom: 24px;
        }
        
        .cart-item-image {
          width: 80px;
          height: 80px;
          object-fit: cover;
          border-radius: var(--radius-sm);
        }
        
        .cart-item-details {
          flex: 1;
        }
        .cart-item-details h4 {
          font-size: 1rem;
          margin-bottom: 4px;
        }
        .cart-item-price {
          font-weight: 600;
          color: var(--color-text-main);
          margin-bottom: 12px;
        }
        
        .cart-item-actions {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        
        .quantity-selector {
          display: flex;
          align-items: center;
          border: 1px solid rgba(0,0,0,0.1);
          border-radius: var(--radius-pill);
          overflow: hidden;
        }
        .quantity-selector button {
          padding: 6px 12px;
          background: transparent;
          color: var(--color-text-main);
        }
        .quantity-selector span {
          min-width: 20px;
          text-align: center;
          font-weight: 500;
          font-size: 0.875rem;
        }
        
        .remove-btn {
          font-size: 0.875rem;
          color: var(--color-text-light);
          text-decoration: underline;
        }
        
        .cart-footer {
          padding: 24px;
          border-top: 1px solid rgba(0,0,0,0.05);
          background: var(--color-beige);
        }
        
        .cart-total {
          display: flex;
          justify-content: space-between;
          font-size: 1.25rem;
          font-weight: 600;
          margin-bottom: 8px;
        }
        
        .cart-taxes-note {
          font-size: 0.875rem;
          color: var(--color-text-light);
          margin-bottom: 16px;
          text-align: center;
        }
        
        .w-full {
          width: 100%;
        }
      `}</style>
    </>
  );
};

export default CartPopup;
