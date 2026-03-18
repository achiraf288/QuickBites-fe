import React, { useContext, useMemo } from 'react'
import './FoodDisplay.css';
import { StoreContext } from '../../context/StoreContext'
import FoodItem from '../FoodItem/FoodItem';
import LoadingSkeleton from '../LoadingSkeleton/LoadingSkeleton';

const FoodDisplay = ({ category, searchQuery = "" }) => {
  const { food_list } = useContext(StoreContext);

  const filteredFood = useMemo(() => {
    let filtered = food_list;

    // Filter by category
    if (category !== "All") {
      filtered = filtered.filter(item => item.category === category);
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(item => 
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query)
      );
    }

    return filtered;
  }, [food_list, category, searchQuery]);

  if (!food_list || food_list.length === 0) {
    return (
      <section className='food-display' id='food-display'>
        <div className="food-display-heading">
          <div>
            <p className='eyebrow'>Loading</p>
            <h2>Discovering dishes...</h2>
            <p className='subtext'>Finding the best options for you</p>
          </div>
        </div>
        <div className="food-display-list">
          <LoadingSkeleton type="food-item" count={8} />
        </div>
      </section>
    );
  }

  return (
    <section className='food-display animate-slide-up' id='food-display'>
      <div className="food-display-heading">
        <div>
          <p className='eyebrow'>
            {searchQuery ? `Search Results (${filteredFood.length})` : 'Trending today'}
          </p>
          <h2>
            {searchQuery ? `Results for "${searchQuery}"` : 'Top dishes near you'}
          </h2>
          <p className='subtext'>
            {searchQuery 
              ? `Found ${filteredFood.length} dish${filteredFood.length !== 1 ? 'es' : ''} matching your search`
              : 'Handpicked favourites from kitchens with <strong>4.5★+</strong> ratings.'
            }
          </p>
        </div>
        <div className="filters">
          <span className="pill">
            {category === "All" ? "All Categories" : category}
            {searchQuery && ` • "${searchQuery}"`}
          </span>
        </div>
      </div>

      {filteredFood.length === 0 ? (
        <div className="no-results">
          <div className="no-results-icon">🔍</div>
          <h3>No dishes found</h3>
          <p>Try adjusting your search or filter criteria</p>
          <button 
            className="clear-search-btn"
            onClick={() => window.location.reload()}
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="food-display-list">
          {filteredFood.map((item, index) => (
            <FoodItem
              key={item._id || index}
              id={item._id}
              name={item.name}
              description={item.description}
              price={item.price}
              image={item.image}
              rating={item.rating || 4.5}
              prepTime={item.prepTime || "15 min"}
              isNew={item.isNew || false}
            />
          ))}
        </div>
      )}
    </section>
  )
}

export default FoodDisplay