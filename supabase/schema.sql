-- ============================================================================
-- Prime Bond Estates — database schema, security policies, and seed data.
-- Run this in the Supabase SQL Editor (Dashboard → SQL Editor → New query).
-- Safe to re-run: it drops and recreates the tables.
-- ============================================================================

drop table if exists public.inquiries cascade;
drop table if exists public.contact_messages cascade;
drop table if exists public.newsletter_subscribers cascade;
drop table if exists public.clients cascade;
drop table if exists public.blog_posts cascade;
drop table if exists public.properties cascade;

-- ── PROPERTIES ──────────────────────────────────────────────────────────────
create table public.properties (
  id          uuid primary key default gen_random_uuid(),
  slug        text unique not null,
  name        text not null,
  category    text not null,
  cat_label   text not null,
  price       text not null,
  old_price   text,
  location    text not null,
  size        text not null,
  status      text not null default 'Available',
  featured    boolean not null default false,
  badge       text not null default 'FOR SALE',
  badge_type  text not null default 'sale',     -- 'promo' | 'featured' | 'sale'
  images      jsonb not null default '[]'::jsonb,
  description text not null default '',
  docs        jsonb not null default '[]'::jsonb,
  landmarks   jsonb not null default '[]'::jsonb,
  created_at  timestamptz not null default now()
);

-- ── BLOG POSTS ──────────────────────────────────────────────────────────────
create table public.blog_posts (
  id         uuid primary key default gen_random_uuid(),
  slug       text unique not null,
  title      text not null,
  category   text not null,
  date       text not null,
  excerpt    text not null default '',
  image      text not null default '',
  status     text not null default 'Published',
  created_at timestamptz not null default now()
);

-- ── INQUIRIES (from property detail + careers stubs) ─────────────────────────
create table public.inquiries (
  id             uuid primary key default gen_random_uuid(),
  name           text not null,
  phone          text,
  email          text,
  property_name  text,
  contact_method text,
  message        text,
  status         text not null default 'pending',
  created_at     timestamptz not null default now()
);

-- ── CONTACT MESSAGES ────────────────────────────────────────────────────────
create table public.contact_messages (
  id         uuid primary key default gen_random_uuid(),
  name       text not null,
  email      text,
  phone      text,
  subject    text,
  message    text,
  created_at timestamptz not null default now()
);

-- ── NEWSLETTER SUBSCRIBERS ──────────────────────────────────────────────────
create table public.newsletter_subscribers (
  id         uuid primary key default gen_random_uuid(),
  email      text unique not null,
  status     text not null default 'active',
  created_at timestamptz not null default now()
);

-- ── CLIENTS ─────────────────────────────────────────────────────────────────
create table public.clients (
  id            uuid primary key default gen_random_uuid(),
  name          text not null,
  phone         text,
  property_name text,
  status        text not null default 'Active',
  created_at    timestamptz not null default now()
);

-- ============================================================================
-- Row Level Security
--   • Public can READ properties + blog posts.
--   • Public (anon) can INSERT inquiries / contact messages / newsletter.
--   • Authenticated (admin) can do everything.
-- ============================================================================
alter table public.properties             enable row level security;
alter table public.blog_posts             enable row level security;
alter table public.inquiries              enable row level security;
alter table public.contact_messages       enable row level security;
alter table public.newsletter_subscribers enable row level security;
alter table public.clients                enable row level security;

-- Public read for catalog content
create policy "public read properties" on public.properties
  for select using (true);
create policy "public read blog" on public.blog_posts
  for select using (true);

-- Admin (any authenticated user) full access
create policy "admin all properties" on public.properties
  for all to authenticated using (true) with check (true);
create policy "admin all blog" on public.blog_posts
  for all to authenticated using (true) with check (true);
create policy "admin all inquiries" on public.inquiries
  for all to authenticated using (true) with check (true);
create policy "admin all contact" on public.contact_messages
  for all to authenticated using (true) with check (true);
create policy "admin all newsletter" on public.newsletter_subscribers
  for all to authenticated using (true) with check (true);
create policy "admin all clients" on public.clients
  for all to authenticated using (true) with check (true);

-- Public form submissions (anonymous inserts only)
create policy "public submit inquiries" on public.inquiries
  for insert to anon with check (true);
create policy "public submit contact" on public.contact_messages
  for insert to anon with check (true);
create policy "public submit newsletter" on public.newsletter_subscribers
  for insert to anon with check (true);

-- ============================================================================
-- Seed data (carried over verbatim from the original site)
-- ============================================================================
insert into public.properties
  (slug, name, category, cat_label, price, old_price, location, size, status, featured, badge, badge_type, images, description, docs, landmarks)
values
  (
    'golden-mile', 'Golden Mile Estate', 'estate', 'Estate · Land',
    '₦5,000,000', '₦6,500,000', 'Omu-Eleni, Ogun State', '500 SQM', 'Available', true,
    'PROMO', 'promo',
    '["https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80","https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80","https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80"]'::jsonb,
    'Golden Mile Estate (Àgbègbè Wúrà) sits in Omu-Eleni Community, Ogun State, sharing boundary with Lagos State — right within the Lagos growth corridor. Surrounded by Grace Polytechnic, Sikiru Adetona College of Education, the Lagos State Logistics Food Hub, and the proposed Lagos American Film City. Fast appreciation, free documentation, 48-hour allocation.',
    '["Registered Survey","Deed of Assignment","C of O In View"]'::jsonb,
    '[{"icon":"🎬","label":"Lagos American Film City"},{"icon":"🍲","label":"Lagos State Logistics Food Hub"},{"icon":"🏫","label":"Grace Polytechnic, Omu"},{"icon":"🎓","label":"Sikiru Adetona College of Education, Omu"}]'::jsonb
  ),
  (
    'lekki-land', 'Lekki Phase 2 Plot', 'land', 'Land',
    '₦12,000,000', null, 'Lekki Phase 2, Lagos', '600 SQM', 'Available', true,
    'FEATURED', 'featured',
    '["https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=1200&q=80","https://images.unsplash.com/photo-1582407947304-fd86f28320be?w=800&q=80","https://images.unsplash.com/photo-1600607687939-ce8a6f349ad6?w=800&q=80"]'::jsonb,
    'A rare plot in the prestigious Lekki Phase 2 axis. Excellent for residential construction or investment. Close to major roads and the Lekki Free Zone.',
    '["Registered Survey","Deed of Assignment"]'::jsonb,
    '[]'::jsonb
  ),
  (
    'sangotedo-duplex', 'Sangotedo Luxury Duplex', 'duplex', 'Duplex',
    '₦45,000,000', null, 'Sangotedo, Lagos', '4 Bed · 5 Bath', 'Available', true,
    'FOR SALE', 'sale',
    '["https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200&q=80","https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&q=80","https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80"]'::jsonb,
    'A beautifully finished luxury duplex in the serene Sangotedo axis. Features all modern fittings, ample parking space, landscaped garden, and an estate environment.',
    '["C of O","Registered Survey","Building Approval"]'::jsonb,
    '[]'::jsonb
  ),
  (
    'ibeju-land', 'Ibeju-Lekki Land', 'land', 'Land',
    '₦8,500,000', '₦10,000,000', 'Ibeju-Lekki, Lagos', '500 SQM', 'Available', false,
    'PROMO', 'promo',
    '["https://images.unsplash.com/photo-1416331108676-a22ccb276e35?w=1200&q=80","https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80","https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&q=80"]'::jsonb,
    'Strategic land along the Ibeju-Lekki corridor — one of Nigeria''s fastest-appreciating real estate zones. Close to the Dangote Refinery and Lekki Free Zone.',
    '["Registered Survey","Deed of Assignment"]'::jsonb,
    '[]'::jsonb
  ),
  (
    'ajah-apartment', 'Ajah 3-Bed Apartment', 'apartment', 'Apartment',
    '₦25,000,000', null, 'Ajah, Lagos', '3 Bed · 3 Bath', 'Available', false,
    'FOR SALE', 'sale',
    '["https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&q=80","https://images.unsplash.com/photo-1600607687939-ce8a6f349ad6?w=800&q=80","https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&q=80"]'::jsonb,
    'A clean, spacious 3-bedroom apartment in a gated estate in Ajah. Modern kitchen, POP ceilings, large balcony, 24/7 security and constant water/power.',
    '["C of O","Registered Survey"]'::jsonb,
    '[]'::jsonb
  ),
  (
    'ogidan-commercial', 'Ogidan Commercial Space', 'commercial', 'Commercial',
    '₦18,000,000', null, 'Ogidan, Sangotedo, Lagos', '250 SQM', 'Available', false,
    'FOR SALE', 'sale',
    '["https://images.unsplash.com/photo-1582407947304-fd86f28320be?w=1200&q=80","https://images.unsplash.com/photo-1416331108676-a22ccb276e35?w=800&q=80","https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80"]'::jsonb,
    'Prime commercial/retail space in the fast-growing Ogidan commercial corridor. High human traffic, close to major roads, perfect for office or retail use.',
    '["C of O","Building Approval"]'::jsonb,
    '[]'::jsonb
  );

insert into public.blog_posts (slug, title, category, date, excerpt, image) values
  ('ogun-lagos-border-goldmine', 'Why the Ogun-Lagos Border Is Nigeria''s Next Real Estate Goldmine', 'Investment', 'May 12, 2026', 'The rapid expansion of Lagos State has pushed development across state lines. Here''s why smart investors are buying land in Ogun State now before prices skyrocket.', 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80'),
  ('verify-land-documents', 'How to Verify Land Documents in Nigeria: A Complete Guide', 'Guide', 'April 28, 2026', 'Before buying any land, you need to verify the title documents. This comprehensive guide walks you through every step of the verification process.', 'https://images.unsplash.com/photo-1600607687939-ce8a6f349ad6?w=800&q=80'),
  ('lagos-film-city', 'Lagos Film City: What It Means for Surrounding Real Estate', 'Market', 'April 10, 2026', 'The proposed Lagos American Film City is set to be a game-changer. Properties near the project are already seeing appreciation of 30–50%.', 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&q=80'),
  ('first-time-buyer-mistakes', '5 Mistakes First-Time Land Buyers Make (And How to Avoid Them)', 'Tips', 'March 22, 2026', 'Buying land for the first time? Here are the five most common mistakes investors make and how working with a reputable firm like Prime Bond protects you.', 'https://images.unsplash.com/photo-1582407947304-fd86f28320be?w=800&q=80'),
  ('cofo-vs-deed', 'C of O vs Deed of Assignment: Which Is More Valuable?', 'News', 'March 5, 2026', 'A common question from land buyers. We break down the differences, what each document protects you from, and what to demand when buying property.', 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80'),
  ('diaspora-investing-2026', 'Investing in Nigerian Real Estate from Abroad: Your Complete 2026 Guide', 'Diaspora', 'Feb 18, 2026', 'For Nigerians in the diaspora, real estate remains one of the safest ways to invest back home. Here''s exactly how to do it with Prime Bond Estates.', 'https://images.unsplash.com/photo-1416331108676-a22ccb276e35?w=800&q=80');

insert into public.clients (name, phone, property_name, status) values
  ('Adeyemi Balogun', '08012345678', 'Golden Mile Estate – Plot 12', 'Active'),
  ('Ngozi Eze', '08087654321', 'Golden Mile Estate – Plot 5', 'Active'),
  ('Femi Adewale', '09011223344', 'Ibeju Plot', 'Completed');

insert into public.inquiries (name, phone, email, property_name, contact_method, message, status) values
  ('Adeyemi Balogun', '08012345678', null, 'Golden Mile Estate', 'Phone Call', 'Interested in a site inspection.', 'pending'),
  ('Chidinma Okafor', null, 'chidinma@email.com', 'Golden Mile Estate', 'Email', 'Please share allocation details.', 'responded'),
  ('Emmanuel Uche', '07098765432', null, 'Lekki Plot', 'WhatsApp', 'Is this still available?', 'responded');

insert into public.newsletter_subscribers (email, created_at) values
  ('investor@gmail.com', '2026-05-18'),
  ('buyer2026@yahoo.com', '2026-05-15'),
  ('lagos.land@email.com', '2026-05-10');
