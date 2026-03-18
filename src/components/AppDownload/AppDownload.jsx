import React from 'react'
import './AppDownload.css'
import { assets } from '../../assets/assets'

const AppDownload = () => {
  return (
    <section className='app-download glass-surface' id='app-download'>
      <div className="app-download-container">
        <div className="app-download-content">
          <div className="app-header">
            <p className="eyebrow">Move faster</p>
            <h3>Download the QuickBite app</h3>
            <p className="subtext">
              Get live tracking, smarter reorders, and app-only offers. Optimized for both light and dark mode.
            </p>
          </div>
          
          <div className="app-features">
            <div className="feature-card">
              <div className="feature-icon">
                <div className="icon-wrapper tracking-icon"></div>
              </div>
              <div className="feature-text">
                <h4>Live Tracking</h4>
                <p>Track your order in real-time</p>
              </div>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">
                <div className="icon-wrapper reorder-icon"></div>
              </div>
              <div className="feature-text">
                <h4>Smart Reorder</h4>
                <p>One-tap reordering of favorites</p>
              </div>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">
                <div className="icon-wrapper offers-icon"></div>
              </div>
              <div className="feature-text">
                <h4>Exclusive Offers</h4>
                <p>App-only deals and discounts</p>
              </div>
            </div>
          </div>
          
          <div className="app-download-platforms">
            <div className="store-button">
              <img src={assets.play_store} alt="Google Play" />
              <div className="button-overlay"></div>
            </div>
            <div className="store-button">
              <img src={assets.app_store} alt="App Store" />
              <div className="button-overlay"></div>
            </div>
          </div>
        </div>
        
        <div className="app-visual">
          <div className="phone-mockup">
            <div className="phone-frame">
              <div className="phone-screen">
                <div className="app-interface">
                  <div className="app-header-bar">
                    <div className="menu-dots"></div>
                    <div className="app-logo">QB</div>
                    <div className="notification-bell"></div>
                  </div>
                  <div className="app-content">
                    <div className="delivery-card">
                      <div className="delivery-status">
                        <div className="status-dot active"></div>
                        <span>On the way</span>
                      </div>
                      <div className="eta-badge">
                        ETA <span>12</span> min
                      </div>
                    </div>
                    <div className="food-items">
                      <div className="food-item"></div>
                      <div className="food-item"></div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="phone-notch"></div>
            </div>
            <div className="floating-elements">
              <div className="floating-element pulse-1"></div>
              <div className="floating-element pulse-2"></div>
              <div className="floating-element pulse-3"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AppDownload