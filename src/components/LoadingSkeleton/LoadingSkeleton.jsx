import React from 'react';
import './LoadingSkeleton.css';

const LoadingSkeleton = ({ type = 'card', count = 1 }) => {
  const renderSkeleton = () => {
    switch (type) {
      case 'food-item':
        return (
          <div className="skeleton food-item-skeleton">
            <div className="skeleton-image skeleton"></div>
            <div className="skeleton-content">
              <div className="skeleton-title skeleton"></div>
              <div className="skeleton-description skeleton"></div>
              <div className="skeleton-footer">
                <div className="skeleton-price skeleton"></div>
                <div className="skeleton-button skeleton"></div>
              </div>
            </div>
          </div>
        );

      case 'header':
        return (
          <div className="skeleton header-skeleton">
            <div className="skeleton-logo skeleton"></div>
            <div className="skeleton-nav">
              <div className="skeleton-nav-item skeleton"></div>
              <div className="skeleton-nav-item skeleton"></div>
              <div className="skeleton-nav-item skeleton"></div>
            </div>
            <div className="skeleton-actions">
              <div className="skeleton-button skeleton"></div>
              <div className="skeleton-button skeleton"></div>
            </div>
          </div>
        );

      case 'cart':
        return (
          <div className="skeleton cart-skeleton">
            <div className="skeleton-cart-item">
              <div className="skeleton-image skeleton"></div>
              <div className="skeleton-text skeleton"></div>
              <div className="skeleton-text skeleton"></div>
              <div className="skeleton-text skeleton"></div>
              <div className="skeleton-button skeleton"></div>
            </div>
          </div>
        );

      case 'text':
        return (
          <div className="skeleton text-skeleton">
            <div className="skeleton-line skeleton"></div>
            <div className="skeleton-line skeleton"></div>
            <div className="skeleton-line skeleton"></div>
          </div>
        );

      case 'search':
        return (
          <div className="skeleton search-skeleton">
            <div className="skeleton-search-bar skeleton"></div>
            <div className="skeleton-filters">
              <div className="skeleton-filter skeleton"></div>
              <div className="skeleton-filter skeleton"></div>
              <div className="skeleton-filter skeleton"></div>
            </div>
          </div>
        );

      default:
        return (
          <div className="skeleton card-skeleton">
            <div className="skeleton-image skeleton"></div>
            <div className="skeleton-content">
              <div className="skeleton-title skeleton"></div>
              <div className="skeleton-text skeleton"></div>
              <div className="skeleton-text skeleton"></div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="loading-skeleton-container">
      {Array.from({ length: count }, (_, index) => (
        <div key={index}>
          {renderSkeleton()}
        </div>
      ))}
    </div>
  );
};

export default LoadingSkeleton;
