import React from 'react';
import { Link } from 'react-router-dom';
import { Play, ThumbsUp, Eye } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn, formatNumber, getCategoryColor } from '../../lib/utils';

interface GameCardProps {
  game: {
    id: string;
    title: string;
    description: string;
    image_url: string;
    category: string;
    likes: number;
    plays: number;
  };
  featured?: boolean;
}

const GameCard = ({ game, featured = false }: GameCardProps) => {
  return (
    <motion.div 
      className={cn(
        "game-card overflow-hidden",
        featured && "col-span-full lg:col-span-2 lg:row-span-2"
      )}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
    >
      <Link to={`/games/${game.id}`} className="block relative">
        {/* Image */}
        <div className={cn(
          "relative overflow-hidden",
          featured ? "h-64 md:h-80" : "h-48"
        )}>
          <img 
            src={game.image_url} 
            alt={game.title}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
          
          {/* Category Badge */}
          <div className={cn(
            "absolute top-4 left-4 px-2 py-1 rounded text-xs font-medium text-white",
            getCategoryColor(game.category)
          )}>
            {game.category}
          </div>
          
          {/* Play Button */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300">
            <div className="btn-accent rounded-full p-3 transform hover:scale-110 transition-transform">
              <Play className="h-6 w-6" />
            </div>
          </div>
        </div>
        
        {/* Content */}
        <div className="p-4">
          <h3 className="text-lg font-bold truncate">{game.title}</h3>
          
          {featured && (
            <p className="text-gray-400 mt-2 line-clamp-2">
              {game.description}
            </p>
          )}
          
          <div className="flex items-center justify-between mt-3">
            <div className="flex items-center space-x-4">
              <div className="flex items-center text-gray-400">
                <ThumbsUp className="h-4 w-4 mr-1" />
                <span className="text-sm">{formatNumber(game.likes)}</span>
              </div>
              <div className="flex items-center text-gray-400">
                <Eye className="h-4 w-4 mr-1" />
                <span className="text-sm">{formatNumber(game.plays)}</span>
              </div>
            </div>
            
            <Link 
              to={`/play/${game.id}`}
              className="btn-primary py-1 px-3 text-sm"
            >
              Play Now
            </Link>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default GameCard;