import React, { useState, useEffect } from 'react';
import './SearchFilter.css';
import { assets } from '../../assets/assets';

const defaultFilters = ['All', 'Fast Delivery', 'Top Rated', 'Pure Veg', 'Budget', 'New on app'];

const SearchFilter = ({ filters = defaultFilters, onSearch, onFilter }) => {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState('All');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [priceRange, setPriceRange] = useState([0, 50]);
  const [sortBy, setSortBy] = useState('name');

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch && onSearch(query);
    }, 300);
    return () => clearTimeout(timer);
  }, [query, onSearch]);

  const handleFilter = (value) => {
    setActive(value);
    onFilter && onFilter(value);
  };

  const handleAdvancedFilter = () => {
    setIsFilterOpen(!isFilterOpen);
  };

  return (
    <div className="search-filter animate-slide-up">
      <div className="search-container">
        <div className="search-bar">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search restaurants or dishes..."
            className="search-input"
          />
          {query && (
            <button className="clear-btn" onClick={() => setQuery('')}>
              ✕
            </button>
          )}
        </div>
        
        <button 
          className={`advanced-filter-btn ${isFilterOpen ? 'active' : ''}`}
          onClick={handleAdvancedFilter}
        >
          ⚙️ Filters
        </button>
      </div>

      <div className="chip-row">
        {filters.map((item) => (
          <button
            key={item}
            className={`chip ${active === item ? 'active' : ''} animate-pulse-hover`}
            onClick={() => handleFilter(item)}
          >
            {item}
          </button>
        ))}
      </div>

      {isFilterOpen && (
        <div className="advanced-filters glass-surface animate-scale-in">
          <div className="filter-section">
            <h4>Price Range</h4>
            <div className="price-range">
              <label>
                Min: ${priceRange[0]}
                <input
                  type="range"
                  min="0"
                  max="50"
                  value={priceRange[0]}
                  onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                />
              </label>
              <label>
                Max: ${priceRange[1]}
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                />
              </label>
            </div>
          </div>

          <div className="filter-section">
            <h4>Sort By</h4>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="name">Name</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Rating</option>
            </select>
          </div>

          <button className="reset-btn" onClick={() => {
            setActive('All');
            setPriceRange([0, 50]);
            setSortBy('name');
            setQuery('');
          }}>
            Reset All
          </button>
        </div>
      )}
    </div>
  );
};

export default SearchFilter



