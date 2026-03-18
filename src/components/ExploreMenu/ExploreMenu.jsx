import PropTypes from 'prop-types'
import { useRef, useState } from 'react'
import './ExploreMenu.css';
import { menu_list } from '../../assets/assets'

const ExploreMenu = ({category,setCategory}) => {
  const listRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const handleMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.pageX - listRef.current.offsetLeft);
    setScrollLeft(listRef.current.scrollLeft);
    listRef.current.style.cursor = 'grabbing';
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    listRef.current.style.cursor = 'grab';
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - listRef.current.offsetLeft;
    const walk = (x - startX) * 2;
    listRef.current.scrollLeft = scrollLeft - walk;
  };

  const handleTouchStart = (e) => {
    setStartX(e.touches[0].pageX - listRef.current.offsetLeft);
    setScrollLeft(listRef.current.scrollLeft);
  };

  const handleTouchMove = (e) => {
    const x = e.touches[0].pageX - listRef.current.offsetLeft;
    const walk = (x - startX) * 2;
    listRef.current.scrollLeft = scrollLeft - walk;
  };

  return (
    <section className='explore-menu' id='explore-menu'>
      <div className="explore-header">
        <div className="header-content">
          <div className="header-badge">
            <span className="badge-icon">🍽️</span>
            <span className="badge-text">Premium Selection</span>
          </div>
          <h2 className="header-title">
            Discover Your
            <span className="title-highlight"> Perfect Bite</span>
          </h2>
          <p className='explore-menu-text'>
            From local favorites to gourmet delights - explore cuisines crafted by top chefs and delivered fresh to your door.
          </p>
          <div className="header-stats">
            <div className="stat-item">
              <strong>50+</strong>
              <span>Cuisines</span>
            </div>
            <div className="stat-item">
              <strong>200+</strong>
              <span>Dishes</span>
            </div>
            <div className="stat-item">
              <strong>30min</strong>
              <span>Delivery</span>
            </div>
          </div>
        </div>
        <div className="header-visual">
          <div className="visual-card">
            <div className="card-icon">👨‍🍳</div>
            <div className="card-text">
              <strong>Chef's Special</strong>
              <p>Daily curated menu</p>
            </div>
          </div>
        </div>
      </div>

      <div 
        className='explore-menu-list' 
        role="tablist" 
        aria-label="Food categories"
        ref={listRef}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onMouseMove={handleMouseMove}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
      >
        {menu_list.map((item,index)=>(
          <button
            key={index}
            type="button"
            role="tab"
            aria-selected={category===item.menu_name}
            onClick={() => {
              if (category === item.menu_name) {
                setCategory("All");
              } else {
                setCategory(item.menu_name);
              }
            }}
            className={category===item.menu_name? "explore-menu-list-item active":"explore-menu-list-item"}
          >
            <div className="thumb">
              <img src={item.menu_image} alt={item.menu_name}/>
            </div>
            <span>{item.menu_name}</span>
          </button>
        ))}
      </div>
    </section>
  )
}

export default ExploreMenu

ExploreMenu.propTypes = {
  category: PropTypes.string.isRequired,
  setCategory: PropTypes.func.isRequired,
}