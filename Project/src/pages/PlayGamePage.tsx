import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useGameStore } from '../store/gameStore';

const PlayGamePage = () => {
  const { id } = useParams<{ id: string }>();
  const { currentGame, loading, error, fetchGameById, incrementGamePlays } = useGameStore();

  useEffect(() => {
    if (id) {
      fetchGameById(id);
      incrementGamePlays(id);
    }
  }, [id]);

  if (loading) {
    return (
      <div className="container-custom py-8">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-800 rounded w-1/4"></div>
          <div className="h-[600px] bg-gray-800 rounded"></div>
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
      {/* Back Button */}
      <Link to={`/games/${id}`} className="inline-flex items-center text-gray-400 hover:text-white mb-6">
        <ArrowLeft className="h-5 w-5 mr-2" />
        Back to Game Details
      </Link>

      {/* Game Title */}
      <h1 className="text-3xl font-bold mb-8">{currentGame.title}</h1>

      {/* Game Frame */}
      <div className="relative aspect-video rounded-xl overflow-hidden bg-gray-800">
        <iframe
          src={currentGame.url}
          title={currentGame.title}
          className="absolute inset-0 w-full h-full"
          allowFullScreen
        />
      </div>
    </div>
  );
};

export default PlayGamePage;