/*
# EchoFlow Database Schema

## Overview
Creates the full database schema for EchoFlow, a multi-user music streaming app.
Users authenticate with Supabase email/password. Each user's data (favorites,
recently played, custom playlists) is isolated via Row Level Security.

## New Tables

1. **profiles**
   - `id` (uuid, PK, references auth.users)
   - `display_name` (text)
   - `avatar_url` (text, nullable)
   - `created_at` (timestamptz)

2. **favorites**
   - `id` (uuid, PK)
   - `user_id` (uuid, NOT NULL, defaults to auth.uid())
   - `track_id` (text, NOT NULL — references static track data in the app)
   - `created_at` (timestamptz)
   - Unique constraint on (user_id, track_id) to prevent duplicate favorites

3. **recently_played**
   - `id` (uuid, PK)
   - `user_id` (uuid, NOT NULL, defaults to auth.uid())
   - `track_id` (text, NOT NULL)
   - `played_at` (timestamptz, defaults to now())
   - Index on (user_id, played_at DESC) for efficient history queries

4. **playlists**
   - `id` (uuid, PK)
   - `user_id` (uuid, NOT NULL, defaults to auth.uid())
   - `title` (text, NOT NULL)
   - `description` (text, nullable)
   - `cover_url` (text, nullable — uses first track's cover if null)
   - `created_at` (timestamptz)

5. **playlist_tracks**
   - `id` (uuid, PK)
   - `playlist_id` (uuid, FK to playlists, ON DELETE CASCADE)
   - `track_id` (text, NOT NULL)
   - `position` (integer, NOT NULL — for ordering)
   - `added_at` (timestamptz)
   - Unique constraint on (playlist_id, track_id)

## Security (RLS)
- All tables have RLS enabled.
- profiles: users can read/update only their own profile.
- favorites: owner-scoped CRUD (user_id defaults to auth.uid()).
- recently_played: owner-scoped CRUD.
- playlists: owner-scoped CRUD.
- playlist_tracks: scoped through parent playlist ownership check.
- All policies use `TO authenticated` with `auth.uid()` ownership checks.
- Owner columns default to `auth.uid()` so inserts omitting user_id still pass WITH CHECK.
*/

-- Profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name text,
  avatar_url text,
  created_at timestamptz DEFAULT now()
);
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_profile" ON profiles;
CREATE POLICY "select_own_profile" ON profiles FOR SELECT
  TO authenticated USING (auth.uid() = id);

DROP POLICY IF EXISTS "update_own_profile" ON profiles;
CREATE POLICY "update_own_profile" ON profiles FOR UPDATE
  TO authenticated USING (auth.uid() = id) WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "insert_own_profile" ON profiles;
CREATE POLICY "insert_own_profile" ON profiles FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = id);

-- Favorites table
CREATE TABLE IF NOT EXISTS favorites (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  track_id text NOT NULL,
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, track_id)
);
ALTER TABLE favorites ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_favorites" ON favorites;
CREATE POLICY "select_own_favorites" ON favorites FOR SELECT
  TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_favorites" ON favorites;
CREATE POLICY "insert_own_favorites" ON favorites FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_favorites" ON favorites;
CREATE POLICY "delete_own_favorites" ON favorites FOR DELETE
  TO authenticated USING (auth.uid() = user_id);

-- Recently played table
CREATE TABLE IF NOT EXISTS recently_played (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  track_id text NOT NULL,
  played_at timestamptz DEFAULT now()
);
ALTER TABLE recently_played ENABLE ROW LEVEL SECURITY;

CREATE INDEX IF NOT EXISTS idx_recently_played_user_played
  ON recently_played (user_id, played_at DESC);

DROP POLICY IF EXISTS "select_own_recent" ON recently_played;
CREATE POLICY "select_own_recent" ON recently_played FOR SELECT
  TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_recent" ON recently_played;
CREATE POLICY "insert_own_recent" ON recently_played FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_recent" ON recently_played;
CREATE POLICY "delete_own_recent" ON recently_played FOR DELETE
  TO authenticated USING (auth.uid() = user_id);

-- Playlists table
CREATE TABLE IF NOT EXISTS playlists (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  title text NOT NULL,
  description text,
  cover_url text,
  created_at timestamptz DEFAULT now()
);
ALTER TABLE playlists ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_playlists" ON playlists;
CREATE POLICY "select_own_playlists" ON playlists FOR SELECT
  TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_playlists" ON playlists;
CREATE POLICY "insert_own_playlists" ON playlists FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "update_own_playlists" ON playlists;
CREATE POLICY "update_own_playlists" ON playlists FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_playlists" ON playlists;
CREATE POLICY "delete_own_playlists" ON playlists FOR DELETE
  TO authenticated USING (auth.uid() = user_id);

-- Playlist tracks table
CREATE TABLE IF NOT EXISTS playlist_tracks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  playlist_id uuid NOT NULL REFERENCES playlists(id) ON DELETE CASCADE,
  track_id text NOT NULL,
  position integer NOT NULL,
  added_at timestamptz DEFAULT now(),
  UNIQUE(playlist_id, track_id)
);
ALTER TABLE playlist_tracks ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_playlist_tracks" ON playlist_tracks;
CREATE POLICY "select_own_playlist_tracks" ON playlist_tracks FOR SELECT
  TO authenticated USING (
    EXISTS (SELECT 1 FROM playlists WHERE playlists.id = playlist_tracks.playlist_id AND playlists.user_id = auth.uid())
  );

DROP POLICY IF EXISTS "insert_own_playlist_tracks" ON playlist_tracks;
CREATE POLICY "insert_own_playlist_tracks" ON playlist_tracks FOR INSERT
  TO authenticated WITH CHECK (
    EXISTS (SELECT 1 FROM playlists WHERE playlists.id = playlist_tracks.playlist_id AND playlists.user_id = auth.uid())
  );

DROP POLICY IF EXISTS "delete_own_playlist_tracks" ON playlist_tracks;
CREATE POLICY "delete_own_playlist_tracks" ON playlist_tracks FOR DELETE
  TO authenticated USING (
    EXISTS (SELECT 1 FROM playlists WHERE playlists.id = playlist_tracks.playlist_id AND playlists.user_id = auth.uid())
  );

-- Auto-create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, display_name)
  VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data->>'display_name', split_part(NEW.email, '@', 1)));
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
