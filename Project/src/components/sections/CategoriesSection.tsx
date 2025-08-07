import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Swords, Puzzle, Brain, TrendingUp, Car, GraduationCap, Dice1 as Dice, Rabbit } from 'lucide-react';

const categories = [
  { name: 'Action', icon: <Swords className="h-8 w-8" />, color: 'from-red-600 to-red-700', path: '/games?category=action' },
  { name: 'Puzzle', icon: <Puzzle className="h-8 w-8" />, color: 'from-blue-600 to-blue-700', path: '/games?category=puzzle' },
  { name: 'Strategy', icon: <Brain className="h-8 w-8" />, color: 'from-purple-600 to-purple-700', path: '/games?category=strategy' },
  { name: 'Sports', icon: <TrendingUp className="h-8 w-8" />, color: 'from-green-600 to-green-700', path: '/games?category=sports' },
  { name: 'Racing', icon: <Car className="h-8 w-8" />, color: 'from-yellow-600 to-yellow-700', path: '/games?category=racing' },
  { name: 'Educational', icon: <GraduationCap className="h-8 w-8" />, color: 'from-teal-600 to-teal-700', path: '/games?category=educational' },
  { name: 'Casino', icon: <Dice className="h-8 w-8" />, color: 'from-pink-600 to-pink-700', path: '/games?category=casino' },
  { name: 'Arcade', icon: <Rabbit className="h-8 w-8" />, color: 'from-orange-600 to-orange-700', path: '/games?category=arcade' },
];

const CategoriesSection = () => {
  return (
    <section className="py-16 bg-gray-900">
      <div className="container-custom">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-bold mb-4">Browse By Category</h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Discover games in your favorite genre or explore something new
          </p>
        </motion.div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link 
                to={category.path}
                className="block group"
              >
                <div className="bg-gray-800 rounded-xl overflow-hidden transition-transform duration-300 group-hover:scale-[1.03]">
                  <div className={`h-24 flex items-center justify-center bg-gradient-to-r ${category.color}`}>
                    <div className="text-white transform transition-transform duration-300 group-hover:scale-110">
                      {category.icon}
                    </div>
                  </div>
                  <div className="p-4 text-center">
                    <h3 className="font-bold text-lg">{category.name}</h3>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;