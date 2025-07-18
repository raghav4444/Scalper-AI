import React from 'react';
import GameCard from './GameCard';
import GameCardSkeleton from './GameCardSkeleton';

interface Game {
  id: string;
  title: string;
  description: string;
  image_url: string;
  category: string;
  likes: number;
  plays: number;
  featured?: boolean;
}

interface GameGridProps {
  games: Game[];
  loading?: boolean;
  featuredFirst?: boolean;
}

const GameGrid = ({ 
  games, 
  loading = false, 
  featuredFirst = true 
}: GameGridProps) => {
  if (loading) {
    return (
      <div className="game-grid animate-enter">
        {Array(8).fill(0).map((_, index) => (
          <GameCardSkeleton key={index} featured={index === 0 && featuredFirst} />
        ))}
      </div>
    );
  }

  if (games.length === 0) {
    return (
      <div className="text-center py-12">
        <h3 className="text-xl text-gray-400">No games found</h3>
        <p className="mt-2 text-gray-500">Try adjusting your filters or search terms.</p>
      </div>
    );
  }

  // Sort games to place featured ones first if needed
  const sortedGames = [...games];
  if (featuredFirst) {
    sortedGames.sort((a, b) => {
      if (a.featured && !b.featured) return -1;
      if (!a.featured && b.featured) return 1;
      return 0;
    });
  }

  return (
    <div className="game-grid animate-enter">
      {sortedGames.map((game) => (
        <GameCard 
          key={game.id} 
          game={game} 
          featured={game.featured} 
        />
      ))}
    </div>
  );
};

export default GameGrid;