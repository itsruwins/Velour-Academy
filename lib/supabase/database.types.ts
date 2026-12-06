// Generated from the Velour Academy Supabase schema (public) on 2026-12-07, then
// trimmed to what the app reads so far. Regenerate in full when a phase needs
// more tables (broker linking, materials, purchases).

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  __InternalSupabase: {
    PostgrestVersion: "14.17";
  };
  public: {
    Tables: {
      profiles: {
        Row: {
          created_at: string;
          discord_avatar: string | null;
          discord_id: string | null;
          discord_username: string | null;
          display_name: string | null;
          email: string | null;
          id: string;
          role: Database["public"]["Enums"]["user_role"];
          status: Database["public"]["Enums"]["user_status"];
          updated_at: string;
        };
        Insert: {
          created_at?: string;
          discord_avatar?: string | null;
          discord_id?: string | null;
          discord_username?: string | null;
          display_name?: string | null;
          email?: string | null;
          id: string;
          role?: Database["public"]["Enums"]["user_role"];
          status?: Database["public"]["Enums"]["user_status"];
          updated_at?: string;
        };
        Update: {
          created_at?: string;
          discord_avatar?: string | null;
          discord_id?: string | null;
          discord_username?: string | null;
          display_name?: string | null;
          email?: string | null;
          id?: string;
          role?: Database["public"]["Enums"]["user_role"];
          status?: Database["public"]["Enums"]["user_status"];
          updated_at?: string;
        };
        Relationships: [];
      };
    };
    Views: { [_ in never]: never };
    Functions: {
      has_active_premium: {
        Args: Record<PropertyKey, never>;
        Returns: boolean;
      };
      is_active_user: { Args: Record<PropertyKey, never>; Returns: boolean };
      is_admin: { Args: Record<PropertyKey, never>; Returns: boolean };
    };
    Enums: {
      user_role: "member" | "admin";
      user_status: "active" | "disabled";
    };
    CompositeTypes: { [_ in never]: never };
  };
};

export type Profile = Database["public"]["Tables"]["profiles"]["Row"];
export type UserRole = Database["public"]["Enums"]["user_role"];
export type UserStatus = Database["public"]["Enums"]["user_status"];
