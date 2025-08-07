import { create } from 'zustand';
import { supabase } from '../lib/supabase';

interface Game {
  id: string;
  title: string;
  description: string;
  image_url: string;
  category: string;
  tags: string[];
  featured: boolean;
  url: string;
  likes: number;
  plays: number;
}

interface GameState {
  games: Game[];
  featuredGames: Game[];
  popularGames: Game[];
  currentGame: Game | null;
  loading: boolean;
  error: string | null;
  
  fetchGames: (options?: { category?: string; sort?: string; limit?: number }) => Promise<void>;
  fetchGameById: (id: string) => Promise<Game | null>;
  incrementGamePlays: (id: string) => Promise<void>;
  likeGame: (id: string) => Promise<void>;
  searchGames: (query: string) => Promise<Game[]>;
}

export const useGameStore = create<GameState>((set, get) => ({
  games: [],
  featuredGames: [],
  popularGames: [],
  currentGame: null,
  loading: false,
  error: null,
  
  fetchGames: async (options = {}) => {
    try {
      set({ loading: true, error: null });
      
      let query = supabase.from('games').select('*');
      
      // Apply category filter
      if (options.category) {
        query = query.eq('category', options.category);
      }
      
      // Apply sorting
      if (options.sort === 'popular') {
        query = query.order('plays', { ascending: false });
      } else if (options.sort === 'newest') {
        query = query.order('created_at', { ascending: false });
      }
      
      // Apply limit
      if (options.limit) {
        query = query.limit(options.limit);
      }
      
      const { data, error } = await query;
      
      if (error) throw error;
      
      set({ games: data, loading: false });
      
    } catch (error: any) {
      set({ error: error.message, loading: false });
    }
  },
  
  fetchGameById: async (id: string) => {
    try {
      set({ loading: true, error: null });
      
      const { data, error } = await supabase
        .from('games')
        .select('*')
        .eq('id', id)
        .single();
      
      if (error) throw error;
      
      set({ currentGame: data, loading: false });
      return data;
      
    } catch (error: any) {
      set({ error: error.message, loading: false });
      return null;
    }
  },
  
  incrementGamePlays: async (id: string) => {
    try {
      const { currentGame } = get();
      
      if (currentGame && currentGame.id === id) {
        // Optimistic update
        set({
          currentGame: {
            ...currentGame,
            plays: currentGame.plays + 1
          }
        });
      }
      
      // Update the plays count
      const { error } = await supabase.rpc('increment_game_plays', { game_id: id });
      
      if (error) throw error;
      
    } catch (error: any) {
      set({ error: error.message });
    }
  },
  
  likeGame: async (id: string) => {
    try {
      const { currentGame, games } = get();
      
      // Optimistic update for current game
      if (currentGame && currentGame.id === id) {
        set({
          currentGame: {
            ...currentGame,
            likes: currentGame.likes + 1
          }
        });
      }
      
      // Optimistic update for games list
      const updatedGames = games.map(game => 
        game.id === id ? { ...game, likes: game.likes + 1 } : game
      );
      
      set({ games: updatedGames });
      
      // Update the likes count
      const { error } = await supabase.rpc('increment_game_likes', { game_id: id });
      
      if (error) throw error;
      
    } catch (error: any) {
      set({ error: error.message });
    }
  },
  
  searchGames: async (query: string) => {
    try {
      set({ loading: true, error: null });
      
      const { data, error } = await supabase
        .from('games')
        .select('*')
        .ilike('title', `%${query}%`)
        .order('plays', { ascending: false });
      
      if (error) throw error;
      
      set({ loading: false });
      return data || [];
      
    } catch (error: any) {
      set({ error: error.message, loading: false });
      return [];
    }
  }
}));