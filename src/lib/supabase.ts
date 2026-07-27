
import { createClient } from "@supabase/supabase-js";

// Define types for Supabase
export type SupabaseVariant = {
  label: string;
  originalPrice: number;
  discountedPrice?: number | null;
  isDealActive?: boolean;
  isAvailable?: boolean;
};

export type SupabaseMenuItem = {
  id: string;
  name: string;
  description?: string;
  category: string;
  image_url?: string;
  variants: SupabaseVariant[];
  created_at: string;
};

export type SupabaseReview = {
  id: string;
  menu_item_id: string;
  customer_name: string;
  rating: number;
  comment?: string;
  created_at: string;
};

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

