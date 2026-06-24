import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Category = {
  id: string;
  name: string;
  slug: string;
  icon: string | null;
};

export type Product = {
  id: string;
  title: string;
  description: string | null;
  price: number;
  old_price: number | null;
  image_url: string | null;
  category_id: string | null;
  platform: string | null;
  level: string | null;
  features: string[] | null;
  stock: number;
  is_featured: boolean;
  is_active: boolean;
  created_at: string;
};

export type CartItem = {
  product: Product;
  quantity: number;
};

export type OrderPayload = {
  customer_name: string;
  customer_email: string;
  customer_phone: string | null;
  items: CartItem[];
  total: number;
};
