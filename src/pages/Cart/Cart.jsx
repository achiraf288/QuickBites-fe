import React, { useContext, useState } from 'react';
import './Cart.css';
import { StoreContext } from '../../context/StoreContext';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../../context/ToastContext';
import LoadingSkeleton from '../../components/LoadingSkeleton/LoadingSkeleton';

const Cart = () => {
  const { cartItem, food_list, removeFromCart, addToCart, getTotalCartAmount } = useContext(StoreContext);
  const { showSuccess, showWarning, showError } = useToast();
  const [promoCode, setPromoCode] = useState('');
  const [isApplyingPromo, setIsApplyingPromo] = useState(false);
  const [promoDiscount, setPromoDiscount] = useState(0);
  const navigate = useNavigate();

  const cartItems = food_list.filter((item) => cartItem[item._id] > 0);
  const subtotal = getTotalCartAmount();
  const deliveryFee = subtotal === 0 ? 0 : 2;
  const discount = subtotal * (promoDiscount / 100);
  const total = subtotal === 0 ? 0 : subtotal + deliveryFee - discount;

  const handleRemoveFromCart = (itemId, itemName) => {
    removeFromCart(itemId);
    showWarning(`${itemName} removed from cart`);
  };

  const handleIncreaseQuantity = (itemId) => {
    addToCart(itemId);
  };

  const handleDecreaseQuantity = (itemId) => {
    removeFromCart(itemId);
  };

  const handleApplyPromo = async () => {
    if (!promoCode.trim()) {
      showError('Please enter a promo code');
      return;
    }

    setIsApplyingPromo(true);
    
    // Simulate API call
    setTimeout(() => {
      if (promoCode.toLowerCase() === 'first20') {
        setPromoDiscount(20);
        showSuccess('Promo code applied! 20% discount');
      } else if (promoCode.toLowerCase() === 'save10') {
        setPromoDiscount(10);
        showSuccess('Promo code applied! 10% discount');
      } else {
        showError('Invalid promo code');
      }
      setIsApplyingPromo(false);
    }, 1000);
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      showError('Your cart is empty');
      return;
    }
    navigate('/order');
  };

  if (!food_list || food_list.length === 0) {
    return (
      <section className="cart">
        <div className="cart-loading">
          <LoadingSkeleton type="cart" count={3} />
        </div>
      </section>
    );
  }

  return (
    <section className="cart animate-slide-up">
      <div className="cart-header">
        <div className="cart-header-content">
          <h1 className="cart-title">
            <span className="cart-icon">🛒</span>
            Your Cart
            <span className="cart-count">{cartItems.length} {cartItems.length === 1 ? 'item' : 'items'}</span>
          </h1>
          <button onClick={() => navigate('/')} className="continue-shopping-btn">
            ← Continue Shopping
          </button>
        </div>
      </div>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <div className="empty-cart-illustration">
            <div className="empty-cart-icon">🛒</div>
            <div className="empty-cart-particles">
              <div className="particle"></div>
              <div className="particle"></div>
              <div className="particle"></div>
            </div>
          </div>
          <h2>Your cart is empty</h2>
          <p>Add some delicious items to get started!</p>
          <button onClick={() => navigate('/')} className="continue-shopping-btn primary">
            Explore Menu
          </button>
        </div>
      ) : (
        <div className="cart-content">
          <div className="cart-items-section">
            <div className="section-header">
              <h3>Order Items</h3>
              <span className="items-count">{cartItems.length} items</span>
            </div>
            
            <div className="cart-items-grid">
              {cartItems.map((item) => (
                <div key={item._id} className="cart-item-card animate-scale-in">
                  <div className="cart-item-image-section">
                    <div className="image-wrapper">
                      <img src={item.image} alt={item.name} className="cart-item-image" />
                      <div className="image-overlay"></div>
                    </div>
                  </div>
                  
                  <div className="cart-item-details">
                    <div className="item-header">
                      <h4 className="item-name">{item.name}</h4>
                      <button
                        onClick={() => handleRemoveFromCart(item._id, item.name)}
                        className="remove-item-btn"
                        type="button"
                      >
                        ✕
                      </button>
                    </div>
                    
                    <div className="item-price">${item.price.toFixed(2)}</div>
                    
                    <div className="item-controls">
                      <div className="quantity-control">
                        <button 
                          className="quantity-btn minus"
                          onClick={() => handleDecreaseQuantity(item._id)}
                          disabled={cartItem[item._id] <= 1}
                        >
                          −
                        </button>
                        <span className="quantity-value">{cartItem[item._id]}</span>
                        <button 
                          className="quantity-btn plus"
                          onClick={() => handleIncreaseQuantity(item._id)}
                        >
                          +
                        </button>
                      </div>
                      
                      <div className="item-total">
                        <span className="total-label">Total</span>
                        <span className="total-value">${(item.price * cartItem[item._id]).toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="cart-sidebar">
            <div className="order-summary glass-surface">
              <div className="summary-header">
                <h3>Order Summary</h3>
                <div className="summary-icon">📋</div>
              </div>
              
              <div className="summary-breakdown">
                <div className="summary-row">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                
                <div className="summary-row">
                  <span>Delivery Fee</span>
                  <span>${deliveryFee.toFixed(2)}</span>
                </div>
                
                {promoDiscount > 0 && (
                  <div className="summary-row discount">
                    <span>Discount ({promoDiscount}%)</span>
                    <span>-${discount.toFixed(2)}</span>
                  </div>
                )}
                
                <div className="summary-divider"></div>
                
                <div className="summary-row total">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
              
              <button onClick={handleCheckout} className="checkout-btn animate-pulse-hover">
                <span className="btn-text">Proceed to Checkout</span>
                <span className="btn-arrow">→</span>
              </button>
            </div>

            <div className="promo-section glass-surface">
              <div className="promo-header">
                <div className="promo-icon">🎁</div>
                <div>
                  <h3>Have a promo code?</h3>
                  <p>Add discount to your order</p>
                </div>
              </div>
              
              <div className="promo-input-wrapper">
                <div className="promo-input-group">
                  <input 
                    type="text" 
                    placeholder='Enter promo code'
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleApplyPromo()}
                    className="promo-input"
                  />
                  <button 
                    type="button" 
                    onClick={handleApplyPromo}
                    disabled={isApplyingPromo}
                    className={`promo-apply-btn ${isApplyingPromo ? 'loading' : ''}`}
                  >
                    {isApplyingPromo ? '...' : 'Apply'}
                  </button>
                </div>
                
                {promoDiscount > 0 && (
                  <div className="promo-success-message">
                    <span className="success-icon">✨</span>
                    {promoDiscount}% discount applied!
                  </div>
                )}
              </div>
            </div>

            <div className="delivery-info glass-surface">
              <div className="info-item">
                <span className="info-icon">🚚</span>
                <div>
                  <h4>Fast Delivery</h4>
                  <p>30 minutes or less</p>
                </div>
              </div>
              <div className="info-item">
                <span className="info-icon">❄️</span>
                <div>
                  <h4>Fresh Guarantee</h4>
                  <p>Fresh or your money back</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Cart;

