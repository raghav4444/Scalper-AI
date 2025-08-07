import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plus, Search, Filter } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { toast } from 'sonner';

interface Game {
  id: string;
  title: string;
  category: string;
  featured: boolean;
  plays: number;
  likes: number;
  created_at: string;
}

const AdminGamesPage = () => {
  const [games, setGames] = useState<Game[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchGames();
  }, []);

  const fetchGames = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('games')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setGames(data || []);
    } catch (error: any) {
      toast.error('Error fetching games: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const toggleFeatured = async (gameId: string, featured: boolean) => {
    try {
      const { error } = await supabase
        .from('games')
        .update({ featured: !featured })
        .eq('id', gameId);

      if (error) throw error;

      setGames(games.map(game => 
        game.id === gameId ? { ...game, featured: !featured } : game
      ));

      toast.success(`Game ${featured ? 'removed from' : 'marked as'} featured`);
    } catch (error: any) {
      toast.error('Error updating game: ' + error.message);
    }
  };

  const filteredGames = games.filter(game =>
    game.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    game.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Games</h1>
          <Link to="/admin/games/new" className="btn-accent">
            <Plus className="h-5 w-5 mr-2" />
            Add New Game
          </Link>
        </div>

        {/* Search and Filter */}
        <div className="bg-gray-800 rounded-xl p-4 mb-8">
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search games..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input pl-10"
              />
            </div>
          </div>
        </div>

        {/* Games Table */}
        <div className="bg-gray-800 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-900">
                  <th className="px-6 py-3 text-left text-sm font-medium text-gray-400">Title</th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-gray-400">Category</th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-gray-400">Plays</th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-gray-400">Likes</th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-gray-400">Featured</th>
                  <th className="px-6 py-3 text-right text-sm font-medium text-gray-400">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-700">
                {loading ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-4 text-center text-gray-400">
                      Loading games...
                    </td>
                  </tr>
                ) : filteredGames.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-4 text-center text-gray-400">
                      No games found
                    </td>
                  </tr>
                ) : (
                  filteredGames.map((game) => (
                    <tr key={game.id} className="hover:bg-gray-700/50">
                      <td className="px-6 py-4">{game.title}</td>
                      <td className="px-6 py-4">
                        <span className="px-2 py-1 text-sm rounded-full bg-gray-700">
                          {game.category}
                        </span>
                      </td>
                      <td className="px-6 py-4">{game.plays}</td>
                      <td className="px-6 py-4">{game.likes}</td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => toggleFeatured(game.id, game.featured)}
                          className={`px-2 py-1 text-sm rounded-full ${
                            game.featured
                              ? 'bg-accent-600/20 text-accent-400'
                              : 'bg-gray-700 text-gray-400'
                          }`}
                        >
                          {game.featured ? 'Featured' : 'Not Featured'}
                        </button>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <Link
                          to={`/admin/games/edit/${game.id}`}
                          className="text-primary-500 hover:text-primary-400"
                        >
                          Edit
                        </Link>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default AdminGamesPage;