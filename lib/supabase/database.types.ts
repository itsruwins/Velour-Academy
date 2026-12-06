// Generated from the Velour Academy Supabase schema (public) on 2026-12-07, then
// trimmed to what the app uses so far. Phase 6 added the broker tables, the
// Discord bot's verification tables (read only) and its two linking functions.
// Regenerate in full when a phase needs more tables (materials, purchases).
// Insert/Update are `never` where the app never writes; the browser can't write
// any of these tables anyway (RLS), so writes go through lib/supabase/admin.ts.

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
      broker_accounts: {
        Row: {
          account_name: string | null;
          broker: string;
          broker_uid: string;
          created_at: string;
          id: string;
          profile_id: string;
          status: string;
          updated_at: string;
          verification_method: string | null;
          verified_at: string | null;
        };
        Insert: {
          account_name?: string | null;
          broker: string;
          broker_uid: string;
          created_at?: string;
          id?: string;
          profile_id: string;
          status?: string;
          updated_at?: string;
          verification_method?: string | null;
          verified_at?: string | null;
        };
        Update: {
          account_name?: string | null;
          status?: string;
          verification_method?: string | null;
          verified_at?: string | null;
        };
        Relationships: [];
      };
      qualification_history: {
        Row: {
          broker: string;
          broker_account_id: string | null;
          broker_uid: string;
          created_at: string;
          effective_at: string | null;
          event_type: string;
          id: string;
          metadata: Json | null;
          profile_id: string | null;
          qualification_status: string;
          qualified_at: string | null;
          source: string;
        };
        Insert: {
          broker: string;
          broker_account_id?: string | null;
          broker_uid: string;
          created_at?: string;
          effective_at?: string | null;
          event_type: string;
          id?: string;
          metadata?: Json | null;
          profile_id?: string | null;
          qualification_status: string;
          qualified_at?: string | null;
          source: string;
        };
        Update: never;
        Relationships: [];
      };
      audit_logs: {
        Row: {
          action: string;
          actor_id: string | null;
          created_at: string;
          entity_id: string | null;
          entity_type: string | null;
          id: string;
          ip_address: unknown;
          metadata: Json | null;
          user_agent: string | null;
          user_id: string | null;
        };
        Insert: {
          action: string;
          actor_id?: string | null;
          entity_id?: string | null;
          entity_type?: string | null;
          metadata?: Json | null;
          user_id?: string | null;
        };
        Update: never;
        Relationships: [];
      };
      // The Discord bot's Errante links. Read only here; written by link_errante_uid.
      discord_verifications: {
        Row: {
          discord_id: string;
          discord_username: string;
          errante_uid: number;
          guild_id: string;
          last_seen_at: string;
          revoked_at: string | null;
          role_active: boolean;
          verified_at: string;
        };
        Insert: never;
        Update: never;
        Relationships: [];
      };
      // The Discord bot's FPG links. Read only here; written by link_fpg_uid.
      fpg_verifications: {
        Row: {
          client_key: string;
          discord_id: string;
          discord_username: string;
          fpg_uid: number;
          guild_id: string;
          last_seen_at: string;
          revoked_at: string | null;
          role_active: boolean;
          verified_at: string;
        };
        Insert: never;
        Update: never;
        Relationships: [];
      };
      premium_access: {
        Row: {
          created_at: string;
          granted_at: string;
          granted_by: string | null;
          id: string;
          purchase_id: string | null;
          revoked_at: string | null;
          revoked_reason: string | null;
          status: Database["public"]["Enums"]["premium_access_status"];
          updated_at: string;
          user_id: string;
        };
        Insert: never;
        Update: never;
        Relationships: [];
      };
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
      // Service role only. Shared with the Discord bot (see features/app/brokers).
      link_errante_uid: { Args: LinkUidArgs; Returns: Json };
      link_fpg_uid: { Args: LinkUidArgs; Returns: Json };
    };
    Enums: {
      premium_access_status: "active" | "revoked";
      user_role: "member" | "admin";
      user_status: "active" | "disabled";
    };
    CompositeTypes: { [_ in never]: never };
  };
};

type LinkUidArgs = {
  p_uid: string;
  p_name: string;
  p_discord_id: string;
  p_discord_username: string;
  p_guild_id: string;
};

export type Profile = Database["public"]["Tables"]["profiles"]["Row"];
export type UserRole = Database["public"]["Enums"]["user_role"];
export type UserStatus = Database["public"]["Enums"]["user_status"];
