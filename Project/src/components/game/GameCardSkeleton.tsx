import React from 'react';
import { cn } from '../../lib/utils';

interface GameCardSkeletonProps {
  featured?: boolean;
}

const GameCardSkeleton = ({ featured = false }: GameCardSkeletonProps) => {
  return (
    <div className={cn(
      "game-card animate-pulse",
      featured && "col-span-full lg:col-span-2 lg:row-span-2"
    )}>
      <div className={cn(
        "bg-gray-800",
        featured ? "h-64 md:h-80" : "h-48"
      )}></div>
      
      <div className="p-4">
        <div className="h-6 bg-gray-800 rounded w-3/4 mb-2"></div>
        
        {featured && (
          <div className="space-y-2 mt-2">
            <div className="h-4 bg-gray-800 rounded w-full"></div>
            <div className="h-4 bg-gray-800 rounded w-2/3"></div>
          </div>
        )}
        
        <div className="flex items-center justify-between mt-4">
          <div className="flex space-x-4">
            <div className="h-4 bg-gray-800 rounded w-16"></div>
            <div className="h-4 bg-gray-800 rounded w-16"></div>
          </div>
          <div className="h-8 bg-gray-800 rounded w-24"></div>
        </div>
      </div>
    </div>
  );
};

export default GameCardSkeleton;