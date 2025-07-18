/*
  # Initialize gaming platform database schema
  
  1. New Tables
    - `profiles` - User profiles for the gaming platform
    - `games` - Game catalog with metadata
    - `game_scores` - User scores for each game
  2. Security
    - Enable RLS on all tables
    - Add policies for authenticated users
*/

-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY REFERENCES auth.users ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  username TEXT UNIQUE NOT NULL,
  avatar_url TEXT,
  email TEXT UNIQUE NOT NULL,
  is_admin BOOLEAN DEFAULT false NOT NULL
);

-- Create games table
CREATE TABLE IF NOT EXISTS games (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  image_url TEXT NOT NULL,
  category TEXT NOT NULL,
  tags TEXT[] DEFAULT '{}',
  featured BOOLEAN DEFAULT false,
  url TEXT NOT NULL,
  likes INTEGER DEFAULT 0,
  plays INTEGER DEFAULT 0
);

-- Create game scores table
CREATE TABLE IF NOT EXISTS game_scores (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  game_id UUID REFERENCES games(id) ON DELETE CASCADE NOT NULL,
  score INTEGER NOT NULL
);

-- Enable Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE games ENABLE ROW LEVEL SECURITY;
ALTER TABLE game_scores ENABLE ROW LEVEL SECURITY;

-- Profile policies
CREATE POLICY "Public profiles are viewable by everyone"
  ON profiles FOR SELECT
  USING (true);

CREATE POLICY "Users can update their own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);

-- Game policies
CREATE POLICY "Games are viewable by everyone"
  ON games FOR SELECT
  USING (true);

CREATE POLICY "Only admins can insert games"
  ON games FOR INSERT
  USING (EXISTS (
    SELECT 1 FROM profiles
    WHERE profiles.id = auth.uid() AND profiles.is_admin = true
  ));

CREATE POLICY "Only admins can update games"
  ON games FOR UPDATE
  USING (EXISTS (
    SELECT 1 FROM profiles
    WHERE profiles.id = auth.uid() AND profiles.is_admin = true
  ));

-- Game scores policies
CREATE POLICY "Game scores are viewable by everyone"
  ON game_scores FOR SELECT
  USING (true);

CREATE POLICY "Users can insert their own scores"
  ON game_scores FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Create initial admin function
CREATE OR REPLACE FUNCTION create_initial_admin(admin_email TEXT, admin_password TEXT)
RETURNS void AS $$
DECLARE
  new_user_id UUID;
BEGIN
  -- Create user in auth.users
  INSERT INTO auth.users (email, password, email_confirmed_at)
  VALUES (admin_email, admin_password, now())
  RETURNING id INTO new_user_id;
  
  -- Create admin profile
  INSERT INTO profiles (id, username, email, is_admin)
  VALUES (new_user_id, 'admin', admin_email, true);
END;
$$ LANGUAGE plpgsql;