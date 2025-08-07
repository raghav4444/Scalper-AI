export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      games: {
        Row: {
          id: string
          created_at: string
          title: string
          description: string
          image_url: string
          category: string
          tags: string[]
          featured: boolean
          url: string
          likes: number
          plays: number
        }
        Insert: {
          id?: string
          created_at?: string
          title: string
          description: string
          image_url: string
          category: string
          tags?: string[]
          featured?: boolean
          url: string
          likes?: number
          plays?: number
        }
        Update: {
          id?: string
          created_at?: string
          title?: string
          description?: string
          image_url?: string
          category?: string
          tags?: string[]
          featured?: boolean
          url?: string
          likes?: number
          plays?: number
        }
      }
      profiles: {
        Row: {
          id: string
          created_at: string
          username: string
          avatar_url: string | null
          email: string
          is_admin: boolean
        }
        Insert: {
          id: string
          created_at?: string
          username: string
          avatar_url?: string | null
          email: string
          is_admin?: boolean
        }
        Update: {
          id?: string
          created_at?: string
          username?: string
          avatar_url?: string | null
          email?: string
          is_admin?: boolean
        }
      }
      game_scores: {
        Row: {
          id: string
          created_at: string
          user_id: string
          game_id: string
          score: number
        }
        Insert: {
          id?: string
          created_at?: string
          user_id: string
          game_id: string
          score: number
        }
        Update: {
          id?: string
          created_at?: string
          user_id?: string
          game_id?: string
          score?: number
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}