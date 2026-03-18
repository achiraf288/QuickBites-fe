import React, { useContext, useState } from 'react';
import './FoodItem.css';
import { assets } from '../../assets/assets';
import { StoreContext } from '../../context/StoreContext';
import { useToast } from '../../context/ToastContext';

const FoodItem = ({ id, name, price, description, image, rating = 4.5, prepTime = "15 min", isNew = false }) => {
  const { cartItem, addToCart, removeFromCart } = useContext(StoreContext);
  const { showSuccess, showInfo } = useToast();
  const [isImageLoading, setIsImageLoading] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  const inCart = cartItem[id];
  const itemCount = inCart || 0;

  const handleAddToCart = () => {
    addToCart(id);
    showSuccess(`${name} added to cart!`);
  };

  const handleRemoveFromCart = () => {
    removeFromCart(id);
    if (itemCount > 1) {
      showInfo(`Removed one ${name} from cart`);
    }
  };

  const handleImageLoad = () => {
    setIsImageLoading(false);
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={i} className="star filled">★</span>);
    }
    
    if (hasHalfStar) {
      stars.push(<span key="half" className="star half">★</span>);
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<span key={`empty-${i}`} className="star empty">★</span>);
    }
    
    return stars;
  };

  return (
    <article 
      className={`food-item animate-scale-in ${isHovered ? 'hovered' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="food-item-img-container">
        <div className="img-frame">
          {isImageLoading && <div className="image-placeholder skeleton"></div>}
          <img 
            className="food-item-image" 
            src={image} 
            alt={name}
            onLoad={handleImageLoad}
            style={{ display: isImageLoading ? 'none' : 'block' }}
          />
        </div>
        
        <div className="img-badges">
          {isNew && <div className="img-badge new">NEW</div>}
          {rating >= 4.5 && <div className="img-badge popular">TOP PICK</div>}
        </div>

        <div className="img-overlay">
          <button className="quick-view-btn animate-pulse-hover">
            👁️ Quick View
          </button>
        </div>
      </div>

      <div className="food-item-info">
        <div className="food-item-header">
          <div className="food-item-name-rating">
            <h3 className="food-item-name">{name}</h3>
            <div className="rating-container">
              <div className="rating-stars">
                {renderStars(rating)}
              </div>
              <span className="rating-text">{rating}</span>
            </div>
          </div>
          
          <div className="food-item-meta">
            <span className="prep-time">⏱️ {prepTime}</span>
          </div>
        </div>

        <p className="food-item-desc">{description}</p>

        <div className="food-item-footer">
          <div className="price-section">
            <span className="food-item-price">${price}</span>
            <span className="price-unit">per item</span>
          </div>

          {itemCount > 0 ? (
            <div className="qty-control animate-scale-in">
              <button 
                type="button" 
                onClick={handleRemoveFromCart} 
                className="qty-btn minus animate-pulse-hover"
                aria-label="Remove one"
              >
                −
              </button>
              <span className="qty-count">{itemCount}</span>
              <button 
                type="button" 
                onClick={handleAddToCart} 
                className="qty-btn plus animate-pulse-hover"
                aria-label="Add one"
              >
                +
              </button>
            </div>
          ) : (
            <button 
              className="add-btn animate-pulse-hover" 
              type="button" 
              onClick={handleAddToCart}
            >
              <img src={assets.add_icon_green} alt="add" className="add-icon" />
              <span>Add to cart</span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
};

export default FoodItem;
