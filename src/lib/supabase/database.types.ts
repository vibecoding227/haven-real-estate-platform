export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          full_name: string;
          phone: string | null;
          search_preference: string | null;
          property_alerts: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          full_name?: string;
          phone?: string | null;
          search_preference?: string | null;
          property_alerts?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          full_name?: string;
          phone?: string | null;
          search_preference?: string | null;
          property_alerts?: boolean;
          updated_at?: string;
        };
        Relationships: [];
      };
      saved_properties: {
        Row: {
          id: string;
          user_id: string;
          property_id: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          property_id: string;
          created_at?: string;
        };
        Update: {
          property_id?: string;
        };
        Relationships: [];
      };
      viewing_requests: {
        Row: {
          id: string;
          user_id: string;
          property_id: string;
          preferred_date: string;
          full_name: string;
          email: string;
          phone: string;
          message: string | null;
          status: "requested" | "confirmed" | "cancelled";
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          property_id: string;
          preferred_date: string;
          full_name: string;
          email: string;
          phone: string;
          message?: string | null;
          status?: "requested" | "confirmed" | "cancelled";
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          preferred_date?: string;
          full_name?: string;
          email?: string;
          phone?: string;
          message?: string | null;
          status?: "requested" | "confirmed" | "cancelled";
          updated_at?: string;
        };
        Relationships: [];
      };
    };
    Views: { [_ in never]: never };
    Functions: { [_ in never]: never };
    Enums: { [_ in never]: never };
    CompositeTypes: { [_ in never]: never };
  };
};

export type Profile = Database["public"]["Tables"]["profiles"]["Row"];
export type SavedProperty =
  Database["public"]["Tables"]["saved_properties"]["Row"];
export type ViewingRequest =
  Database["public"]["Tables"]["viewing_requests"]["Row"];
