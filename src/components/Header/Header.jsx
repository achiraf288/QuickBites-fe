import React, { useState, useEffect } from "react";
import "./Header.css";
import { assets } from "../../assets/assets";

const Header = () => {
  const headerImages = [assets.headerim, assets.f1, assets.f2, assets.f3];
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % headerImages.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      className="header"
      style={{ backgroundImage: `url(${headerImages[currentImageIndex]})` }}
    >
      <div className="header-gradient" />

      <div className="header-grid">
        <div className="header-contents">
          <p className="eyebrow">Lightning-fast delivery • 30 minutes or less</p>
          <h1 className="hero-title">
            Crave-worthy meals,
            {/* <span> At your doorstep.</span> */}
          </h1>
          {/* <p className="lede">
            Discover handpicked cuisines from award-winning restaurants. Real-time tracking, 
            exclusive deals, and eco-friendly packaging make every order special.
          </p> */}
          <div className="header-actions">
            <a href="#explore-menu" className="primary-btn">Order now</a>
            <a href="#app-download" className="ghost-link">Download app</a>
          </div>

          <div className="stats">
            <div>
              <strong>4.9</strong>
              <span>Customer rating</span>
            </div>
            <div>
              <strong>1200+</strong>
              <span>Restaurant partners</span>
            </div>
            <div>
              <strong>15 min</strong>
              <span>Average delivery</span>
            </div>
          </div>
        </div>

        <div className="pizza-delivery-animation">
          <div className="delivery-scene">
            <div className="pizza-guy-bike">
              <div className="bike">
                <div className="bike-frame"></div>
                <div className="bike-wheel front"></div>
                <div className="bike-wheel back"></div>
                <div className="bike-seat"></div>
                <div className="bike-handlebars"></div>
              </div>
              <div className="pizza-guy">
                <div className="head">
                  <div className="face"></div>
                  <div className="cap"></div>
                </div>
                <div className="body">
                  <div className="torso"></div>
                  <div className="arms">
                    <div className="arm left"></div>
                    <div className="arm right">
                      <div className="pizza-box">
                        <div className="box-lid"></div>
                        <div className="box-base"></div>
                      </div>
                    </div>
                  </div>
                  <div className="legs">
                    <div className="leg left"></div>
                    <div className="leg right"></div>
                  </div>
                </div>
              </div>
            </div>
            <div className="delivery-path"></div>
            <div className="steam">
              <div className="steam-particle"></div>
              <div className="steam-particle"></div>
              <div className="steam-particle"></div>
            </div>
          </div>
          <div className="delivery-text">
            <p>Hot & Fresh</p>
            <p>On the way!</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Header;
