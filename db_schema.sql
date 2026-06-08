-- db_schema.sql
-- Run this in your Supabase SQL Editor to create tables for MoveEasy India.

-- 1. Create Profiles Table (Users and Flatmates)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  name TEXT NOT NULL,
  age INTEGER,
  gender TEXT,
  college TEXT,
  company TEXT,
  role TEXT,
  language TEXT,
  budget INTEGER,
  food TEXT,
  bio TEXT,
  avatar_url TEXT,
  joining_date TEXT,
  is_verified BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 2. Create Neighborhoods Table
CREATE TABLE IF NOT EXISTS public.neighborhoods (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  lat FLOAT NOT NULL,
  lng FLOAT NOT NULL,
  safety_score FLOAT DEFAULT 0.0,
  metro_score FLOAT DEFAULT 0.0,
  cost_score FLOAT DEFAULT 0.0,
  food_score FLOAT DEFAULT 0.0,
  overall_score FLOAT DEFAULT 0.0,
  rent_range TEXT
);

-- 3. Create Properties Table (PGs and Shared Flats)
CREATE TABLE IF NOT EXISTS public.properties (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  neighborhood_id TEXT REFERENCES public.neighborhoods(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  type TEXT NOT NULL, -- 'pg', 'shared_flat', 'entire_flat'
  rent INTEGER NOT NULL,
  sharing TEXT, -- 'single', 'double', 'triple'
  gender_allowed TEXT, -- 'co-ed', 'boys', 'girls'
  amenities TEXT[] DEFAULT '{}',
  is_verified BOOLEAN DEFAULT FALSE,
  image_url TEXT,
  contact_number TEXT,
  lat FLOAT NOT NULL,
  lng FLOAT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 4. Create Connections Table (Matches)
CREATE TABLE IF NOT EXISTS public.connections (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  sender_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  receiver_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  status TEXT NOT NULL CHECK (status IN ('pending', 'accepted', 'rejected')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  UNIQUE(sender_id, receiver_id)
);

-- 5. Create Chat Messages Table
CREATE TABLE IF NOT EXISTS public.chat_messages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  sender_id TEXT NOT NULL, -- UUID string or 'ai-assistant'
  receiver_id TEXT NOT NULL, -- UUID string or 'ai-assistant'
  message_text TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.properties ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.neighborhoods ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.connections ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chat_messages ENABLE ROW LEVEL SECURITY;

-- Create basic RLS Policies (allows reading, and updates if authenticated)
CREATE POLICY "Allow public read access to properties" ON public.properties FOR SELECT TO public USING (true);
CREATE POLICY "Allow public read access to neighborhoods" ON public.neighborhoods FOR SELECT TO public USING (true);
CREATE POLICY "Allow public read access to profiles" ON public.profiles FOR SELECT TO public USING (true);
CREATE POLICY "Allow user edit access on their profile" ON public.profiles FOR ALL TO authenticated USING (auth.uid() = id);

-- Seed Initial Neighborhood Data
INSERT INTO public.neighborhoods (id, name, description, lat, lng, safety_score, metro_score, cost_score, food_score, overall_score, rent_range) VALUES
('hsr-layout', 'HSR Layout', 'HSR Layout is the startup hub of Bangalore, boasting excellent food joints, tree-lined avenues, and close proximity to Outer Ring Road (ORR) tech parks.', 12.9141, 77.6413, 8.5, 6.8, 6.5, 9.2, 7.8, '₹12,000 - ₹20,000'),
('btm-layout', 'BTM Layout', 'BTM Layout is highly popular among students and freshers due to its budget-friendly PG options, extensive food stalls, and close connectivity to Koramangala.', 12.9166, 77.6101, 7.8, 8.0, 8.5, 8.8, 8.3, '₹8,000 - ₹14,000'),
('bommanahalli', 'Bommanahalli', 'Bommanahalli sits on the Hosur Road highway. It offers incredibly affordable housing and direct transit routes to Electronic City, making it a favorite for fresh graduates.', 12.9030, 77.6244, 7.2, 7.5, 9.0, 7.8, 7.9, '₹7,000 - ₹12,000'),
('koramangala', 'Koramangala', 'Koramangala is the food and nightlife capital of Bangalore. It is highly vibrant, filled with cafes, but rent commands a premium price tag.', 12.9279, 77.6271, 8.8, 7.0, 5.0, 9.6, 7.6, '₹15,000 - ₹25,000'),
('electronic-city', 'Electronic City Phase 1', 'Electronic City is the IT heartland of south Bangalore. Perfect for people working at Wipro, Infosys, Tech Mahindra, or HP, offering massive co-living spaces.', 12.8485, 77.6601, 8.2, 6.0, 8.0, 8.0, 7.6, '₹9,000 - ₹16,000')
ON CONFLICT (id) DO NOTHING;

-- Seed Initial Properties Data
INSERT INTO public.properties (neighborhood_id, title, type, rent, sharing, gender_allowed, amenities, is_verified, image_url, contact_number, lat, lng) VALUES
('hsr-layout', 'Stanza Living Munich House (Co-living PG)', 'pg', 14500, 'double', 'co-ed', ARRAY['Wi-Fi', 'AC', 'Power Backup', 'Gym', 'Meals Included'], true, 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=300', '+91 98765 43210', 12.9102, 77.6450),
('hsr-layout', 'Premium 2BHK Shared Flat Room', 'shared_flat', 16000, 'single', 'girls', ARRAY['Wi-Fi', 'Washing Machine', 'Kitchen access', 'Security'], true, 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&q=80&w=300', '+91 99999 88888', 12.9180, 77.6390),
('btm-layout', 'Zolo Stay Staycation (Luxury PG)', 'pg', 9500, 'double', 'boys', ARRAY['Wi-Fi', 'Power Backup', 'Daily Cleaning', 'Meals Included'], true, 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&q=80&w=300', '+91 90123 45678', 12.9195, 77.6080),
('bommanahalli', 'Cozy 1RK Studio Apartment', 'entire_flat', 10500, 'single', 'co-ed', ARRAY['Wi-Fi', 'Kitchenette', 'Refrigerator', 'Balcony'], false, 'https://images.unsplash.com/photo-1536376072261-38c75010e6c9?auto=format&fit=crop&q=80&w=300', '+91 91111 22222', 12.9045, 77.6260),
('electronic-city', 'Colive 157 Nexus (Silicon Valley Room)', 'pg', 11000, 'double', 'co-ed', ARRAY['Wi-Fi', 'Smart TV', 'Games Room', 'Housekeeping', 'Biometric Entry'], true, 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&q=80&w=300', '+91 92222 33333', 12.8450, 77.6620),
('koramangala', 'Gated Society 3BHK Shared Room', 'shared_flat', 18500, 'single', 'boys', ARRAY['Wi-Fi', 'Gym', 'Swimming Pool', 'Parking', 'Cook Available'], true, 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=300', '+91 94444 55555', 12.9300, 77.6220);
