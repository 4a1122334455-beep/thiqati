-- فئات الألعاب
CREATE TABLE IF NOT EXISTS categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text NOT NULL UNIQUE,
  icon text,
  created_at timestamptz DEFAULT now()
);

-- منتجات (حسابات الألعاب)
CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  price numeric(10,2) NOT NULL DEFAULT 0,
  old_price numeric(10,2),
  image_url text,
  category_id uuid REFERENCES categories(id) ON DELETE SET NULL,
  platform text,
  level text,
  features text[],
  stock int NOT NULL DEFAULT 1,
  is_featured boolean DEFAULT false,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_products_category ON products(category_id);
CREATE INDEX IF NOT EXISTS idx_products_featured ON products(is_featured) WHERE is_featured = true;

-- الطلبات
CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name text NOT NULL,
  customer_email text NOT NULL,
  customer_phone text,
  items jsonb NOT NULL DEFAULT '[]'::jsonb,
  total numeric(10,2) NOT NULL DEFAULT 0,
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

-- تفعيل RLS
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

-- سياسات الفئات (قراءة عامة)
CREATE POLICY "read_categories" ON categories FOR SELECT TO anon, authenticated USING (true);

-- سياسات المنتجات (قراءة عامة)
CREATE POLICY "read_products" ON products FOR SELECT TO anon, authenticated USING (is_active = true);

-- سياسات الطلبات (إدراج عام، قراءة للمستخدمين المسجلين)
CREATE POLICY "insert_orders" ON orders FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "read_orders" ON orders FOR SELECT TO authenticated USING (true);

-- بيانات أولية للفئات
INSERT INTO categories (name, slug, icon) VALUES
  ('ببجي', 'pubg', 'Gamepad2'),
  ('فري فاير', 'freefire', 'Flame'),
  ('فورتنايت', 'fortnite', 'Trophy'),
  ('كول أوف ديوتي', 'cod', 'Crosshair'),
  ('ماين كرافت', 'minecraft', 'Box'),
  ('روبلوكس', 'roblox', 'Cubes'),
  ('ألعاب أخرى', 'other', 'Sparkles')
ON CONFLICT (slug) DO NOTHING;
