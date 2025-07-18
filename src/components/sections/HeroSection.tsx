import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Gamepad2, Award, Users } from 'lucide-react';

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden pt-16 pb-20 md:pt-20 md:pb-28">
      {/* Background */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-gaming-dark to-gaming-dark/90 z-10"></div>
        <div 
          className="absolute top-0 left-0 right-0 bottom-0 opacity-30 z-0 bg-cover bg-center" 
          style={{ 
            backgroundImage: "url('https://images.pexels.com/photos/3165335/pexels-photo-3165335.jpeg')",
          }}
        ></div>
      </div>
      
      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Play <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-accent-500">Unlimited</span> Games Online For Free
            </h1>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Access thousands of free games across all genres. No downloads, no signups required to start playing. Join our community of gamers today!
            </p>
            
            {/* Search Bar */}
            <div className="relative max-w-md mb-8">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-4 py-3 bg-gray-800/80 backdrop-blur-sm border border-gray-700 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                placeholder="Search for games..."
              />
              <button className="absolute inset-y-0 right-0 px-4 py-2 bg-primary-600 text-white rounded-r-lg hover:bg-primary-700 transition-colors">
                Search
              </button>
            </div>
            
            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <Link to="/games" className="btn-accent px-6 py-3">
                Browse Games
              </Link>
              <Link to="/games?category=featured" className="btn-outline px-6 py-3">
                Featured Games
              </Link>
            </div>
          </motion.div>
          
          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="hidden lg:block"
          >
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl border border-gray-700/50">
                <div className="flex items-center justify-center h-14 w-14 rounded-full bg-primary-500/20 text-primary-400 mb-4">
                  <Gamepad2 className="h-7 w-7" />
                </div>
                <h3 className="text-2xl font-bold mb-1">1000+</h3>
                <p className="text-gray-400">Free games available</p>
              </div>
              
              <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl border border-gray-700/50">
                <div className="flex items-center justify-center h-14 w-14 rounded-full bg-accent-500/20 text-accent-400 mb-4">
                  <Award className="h-7 w-7" />
                </div>
                <h3 className="text-2xl font-bold mb-1">Top Rated</h3>
                <p className="text-gray-400">High quality games</p>
              </div>
              
              <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl border border-gray-700/50">
                <div className="flex items-center justify-center h-14 w-14 rounded-full bg-green-500/20 text-green-400 mb-4">
                  <Users className="h-7 w-7" />
                </div>
                <h3 className="text-2xl font-bold mb-1">500K+</h3>
                <p className="text-gray-400">Active players monthly</p>
              </div>
              
              <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl border border-gray-700/50 relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-r from-primary-600/20 to-accent-600/20 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
                <div className="relative">
                  <h3 className="text-2xl font-bold mb-1">Join Now</h3>
                  <p className="text-gray-400 mb-4">Create a free account</p>
                  <Link to="/register" className="text-accent-500 font-medium group-hover:text-white transition-colors duration-300">
                    Sign Up →
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;