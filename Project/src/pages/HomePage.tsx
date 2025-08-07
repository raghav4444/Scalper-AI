import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Star } from 'lucide-react';
import { supabase } from '../lib/supabase';
import GameGrid from '../components/game/GameGrid';
import HeroSection from '../components/sections/HeroSection';
import CategoriesSection from '../components/sections/CategoriesSection';

const HomePage = () => {
  const [featuredGames, setFeaturedGames] = useState([]);
  const [popularGames, setPopularGames] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGames = async () => {
      setLoading(true);

      // Fetch featured games
      const { data: featuredData, error: featuredError } = await supabase
        .from('games')
        .select('*')
        .eq('featured', true)
        .limit(5);

      if (featuredError) {
        console.error('Error fetching featured games:', featuredError);
      } else {
        setFeaturedGames(featuredData);
      }

      // Fetch popular games (sorted by plays)
      const { data: popularData, error: popularError } = await supabase
        .from('games')
        .select('*')
        .order('plays', { ascending: false })
        .limit(8);

      if (popularError) {
        console.error('Error fetching popular games:', popularError);
      } else {
        setPopularGames(popularData);
      }

      setLoading(false);
    };

    fetchGames();
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <HeroSection />
      
      {/* Featured Games Section */}
      <section className="py-16">
        <div className="container-custom">
          <div className="flex justify-between items-center mb-8">
            <motion.h2 
              className="text-3xl font-bold" 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Star className="inline-block mr-2 text-yellow-500" /> Featured Games
            </motion.h2>
            <Link to="/games" className="btn-outline flex items-center">
              View All <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
          
          <GameGrid games={featuredGames} loading={loading} featuredFirst={true} />
        </div>
      </section>
      
      {/* Categories Section */}
      <CategoriesSection />
      
      {/* Popular Games Section */}
      <section className="py-16 bg-gaming-dark">
        <div className="container-custom">
          <div className="flex justify-between items-center mb-8">
            <motion.h2 
              className="text-3xl font-bold" 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              Most Popular
            </motion.h2>
            <Link to="/games?sort=popular" className="btn-outline flex items-center">
              View All <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
          
          <GameGrid games={popularGames} loading={loading} featuredFirst={false} />
        </div>
      </section>
      
      {/* Join Community Section */}
      <section className="py-20 bg-gradient-to-r from-gaming-highlight/20 to-accent-900/20">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-4xl font-bold mb-4">Join Our Gaming Community</h2>
            <p className="text-xl text-gray-300 mb-8">
              Connect with other gamers, share your achievements, and discover new games.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link to="/register" className="btn-accent px-8 py-3 text-lg">
                Sign Up Now
              </Link>
              <Link to="/games" className="btn-outline px-8 py-3 text-lg">
                Browse Games
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;