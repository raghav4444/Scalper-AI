import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Play, ThumbsUp, Eye, ArrowLeft } from 'lucide-react';
import { useGameStore } from '../store/gameStore';
import { formatNumber, getCategoryColor } from '../lib/utils';

const GameDetailsPage = () => {
  const { id } = useParams<{ id: string }>();
  const { currentGame, loading, error, fetchGameById, likeGame } = useGameStore();
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    if (id) {
      fetchGameById(id);
    }
  }, [id]);

  const handleLike = async () => {
    if (id && !liked) {
      await likeGame(id);
      setLiked(true);
    }
  };

  if (loading) {
    return (
      <div className="container-custom py-8">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-800 rounded w-1/4"></div>
          <div className="h-64 bg-gray-800 rounded"></div>
          <div className="h-8 bg-gray-800 rounded w-1/2"></div>
          <div className="h-24 bg-gray-800 rounded"></div>
        </div>
      </div>
    );
  }

  if (error || !currentGame) {
    return (
      <div className="container-custom py-8 text-center">
        <h2 className="text-2xl font-bold text-error-500">Game not found</h2>
        <Link to="/games" className="btn-primary mt-4">
          Back to Games
        </Link>
      </div>
    );
  }

  return (
    <div className="container-custom py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Back Button */}
        <Link to="/games" className="inline-flex items-center text-gray-400 hover:text-white mb-6">
          <ArrowLeft className="h-5 w-5 mr-2" />
          Back to Games
        </Link>

        {/* Game Header */}
        <div className="relative rounded-xl overflow-hidden mb-8">
          <img
            src={currentGame.image_url}
            alt={currentGame.title}
            className="w-full h-64 md:h-96 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent"></div>
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium mb-4 ${getCategoryColor(currentGame.category)}`}>
              {currentGame.category}
            </div>
            <h1 className="text-4xl font-bold mb-2">{currentGame.title}</h1>
            <div className="flex items-center gap-4 text-gray-300">
              <div className="flex items-center">
                <ThumbsUp className="h-5 w-5 mr-2" />
                {formatNumber(currentGame.likes)}
              </div>
              <div className="flex items-center">
                <Eye className="h-5 w-5 mr-2" />
                {formatNumber(currentGame.plays)}
              </div>
            </div>
          </div>
        </div>

        {/* Game Actions */}
        <div className="flex flex-wrap gap-4 mb-8">
          <Link to={`/play/${currentGame.id}`} className="btn-accent">
            <Play className="h-5 w-5 mr-2" />
            Play Now
          </Link>
          <button
            onClick={handleLike}
            disabled={liked}
            className={`btn-outline ${liked ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <ThumbsUp className="h-5 w-5 mr-2" />
            {liked ? 'Liked' : 'Like Game'}
          </button>
        </div>

        {/* Game Description */}
        <div className="bg-gray-800 rounded-xl p-6 mb-8">
          <h2 className="text-2xl font-bold mb-4">About this Game</h2>
          <p className="text-gray-300 leading-relaxed">{currentGame.description}</p>
        </div>

        {/* Tags */}
        {currentGame.tags && currentGame.tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {currentGame.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 bg-gray-800 rounded-full text-sm text-gray-300"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default GameDetailsPage;