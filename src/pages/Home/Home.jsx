import React, { useState, useEffect } from 'react'
import './Home.css'
import Header from '../../components/Header/Header'
import SearchFilter from '../../components/SearchFilter/SearchFilter'
import ExploreMenu from '../../components/ExploreMenu/ExploreMenu'
import FoodDisplay from '../../components/FoodDisplay/FoodDisplay'
import AppDownload from '../../components/AppDownload/AppDownload'
import LoadingSkeleton from '../../components/LoadingSkeleton/LoadingSkeleton'

const Home = () => {
  const [category, setCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time for demo purposes
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  const handleFilter = (filterCategory, priceRange, sortBy) => {
    // Handle advanced filtering logic here
    console.log('Filter applied:', { filterCategory, priceRange, sortBy });
  };

  return (
    <div className='home'>
      <Header />
      <div className="section-shell">
        {isLoading ? (
          <div className="loading-state">
            <LoadingSkeleton type="search" count={1} />
            <LoadingSkeleton type="food-item" count={6} />
          </div>
        ) : (
          <>
            <SearchFilter 
              onSearch={handleSearch}
              onFilter={handleFilter}
            />
            <ExploreMenu category={category} setCategory={setCategory} />
            <FoodDisplay category={category} searchQuery={searchQuery} />
            <AppDownload />
          </>
        )}
      </div>
    </div>
  )
}

export default Home