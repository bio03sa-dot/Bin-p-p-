-- ============================================
-- Bon Pèpè — Estrikti Baz Done Supabase
-- Kopye tout sa a nan SQL Editor Supabase la epi klike "Run"
-- ============================================

-- Tab pwodwi yo
create table if not exists products (
  id text primary key default gen_random_uuid()::text,
  name text not null,
  category text not null,
  price numeric not null default 0,
  compare_at numeric,
  stock integer not null default 0,
  images text[] default '{}',
  description text default '',
  featured boolean default false,
  created_at timestamptz default now()
);

-- Tab kòmand yo
create table if not exists orders (
  id text primary key default ('ORD-' || substr(gen_random_uuid()::text, 1, 6)),
  customer jsonb not null,
  method text not null,
  items jsonb not null,
  total numeric not null default 0,
  status text not null default 'Annatant',
  created_at timestamptz default now()
);

-- Tab paramèt (yon sèl liy: kontak, MonCash, NatCash)
create table if not exists settings (
  id int primary key default 1,
  whatsapp text default '50937000000',
  email text default 'kontak@bonpepe.com',
  moncash_number text default '50937000000',
  natcash_number text default '50937000000',
  constraint single_row check (id = 1)
);
insert into settings (id) values (1) on conflict (id) do nothing;

-- ============================================
-- Sekirite (Row Level Security)
-- ============================================
alter table products enable row level security;
alter table orders enable row level security;
alter table settings enable row level security;

-- Tout moun (menm san login) ka LI pwodwi yo ak paramèt yo (pou boutik la mache)
create policy "Piblik ka li pwodwi" on products for select using (true);
create policy "Piblik ka li paramèt" on settings for select using (true);

-- Tout moun ka KREYE yon kòmand (kliyan k ap achte a)
create policy "Piblik ka kreye kòmand" on orders for insert with check (true);

-- SÈLMAN moun ki konekte (admin) ka modifye/efase pwodwi, wè/modifye kòmand, chanje paramèt
create policy "Admin ka jere pwodwi" on products for all using (auth.role() = 'authenticated');
create policy "Admin ka wè kòmand" on orders for select using (auth.role() = 'authenticated');
create policy "Admin ka modifye kòmand" on orders for update using (auth.role() = 'authenticated');
create policy "Admin ka modifye paramèt" on settings for update using (auth.role() = 'authenticated');

-- ============================================
-- Kèk pwodwi egzanp pou kòmanse
-- ============================================
insert into products (name, category, price, compare_at, stock, description, featured) values
('Chemiz Denim Klasik', 'Chemiz', 850, 1200, 6, 'Chemiz denim pèpè bon kalite, byen tcheke pyès pa pyès anvan nou mete l sou sit la.', true),
('Pantalon Cargo Militè', 'Pantalon', 950, 1500, 0, 'Pantalon cargo rezistan, plizyè pòch, estil ijenn.', true),
('Chosèt Pak (3 Pè)', 'Chosèt', 250, null, 20, 'Pak 3 pè chosèt koton dwa, konfòtab pou chak jou.', false),
('Kaskèt Vintaj', 'Aksèswa', 400, 600, 3, 'Kaskèt vintaj, estil klasik ki mache ak tout style.', true)
on conflict do nothing;
