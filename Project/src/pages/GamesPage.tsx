import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Filter } from 'lucide-react';
import GameGrid from '../components/game/GameGrid';
import { useGameStore } from '../store/gameStore';
import { debounce } from '../lib/utils';

const categories = [
  'All',
  'Action',
  'Puzzle',
  'Strategy',
  'Sports',
  'Racing',
  'Arcade',
];

const GamesPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'All');
  const { games, loading, fetchGames, searchGames } = useGameStore();

  useEffect(() => {
    if (selectedCategory === 'All') {
      fetchGames();
    } else {
      fetchGames({ category: selectedCategory.toLowerCase() });
    }
  }, [selectedCategory]);

  const handleSearch = debounce(async (query: string) => {
    if (query.trim()) {
      const results = await searchGames(query);
      // Results are handled by the store
    }
  }, 300);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    handleSearch(query);
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    if (category === 'All') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', category.toLowerCase());
    }
    setSearchParams(searchParams);
  };

  return (
    <div className="container-custom py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold mb-8">Browse Games</h1>

        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="text"
              placeholder="Search games..."
              value={searchQuery}
              onChange={handleSearchChange}
              className="input pl-10 w-full"
            />
          </div>
          
          <div className="flex items-center gap-4 overflow-x-auto pb-2">
            <Filter className="text-gray-400 h-5 w-5 flex-shrink-0" />
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => handleCategoryChange(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  selectedCategory === category
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Games Grid */}
        <GameGrid games={games} loading={loading} />
      </motion.div>
    </div>
  );
};

export default GamesPage;