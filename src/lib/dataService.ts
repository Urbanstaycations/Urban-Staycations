import { supabase, isSupabaseConfigured } from './supabase';
import { 
  RestaurantTable, 
  MenuItem, 
  Reservation, 
  BusinessHours, 
  BlockedDate, 
  RestaurantSettings,
  ReservationStatus
} from '../types';
import { 
  INITIAL_SETTINGS, 
  INITIAL_BUSINESS_HOURS, 
  INITIAL_TABLES, 
  INITIAL_MENU_ITEMS, 
  INITIAL_RESERVATIONS, 
  INITIAL_BLOCKED_DATES 
} from './seedData';

// Storage keys for offline/fallback mode
const KEYS = {
  SETTINGS: 'aurelia_settings',
  BUSINESS_HOURS: 'aurelia_business_hours',
  TABLES: 'aurelia_tables',
  MENU: 'aurelia_menu',
  RESERVATIONS: 'aurelia_reservations',
  BLOCKED_DATES: 'aurelia_blocked_dates',
  ADMIN_DEMO: 'aurelia_admin_auth'
};

// Helper for local storage
const getLocal = <T>(key: string, fallback: T): T => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch (e) {
    console.warn(`Error reading ${key} from localStorage`, e);
    return fallback;
  }
};

const setLocal = <T>(key: string, value: T): void => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.warn(`Error writing ${key} to localStorage`, e);
  }
};

// Data Service API
export const dataService = {
  // Settings
  async getSettings(): Promise<RestaurantSettings> {
    if (isSupabaseConfigured()) {
      try {
        const { data, error } = await supabase.from('restaurant_settings').select('*').limit(1).maybeSingle();
        if (!error && data) {
          setLocal(KEYS.SETTINGS, data);
          return data;
        }
      } catch (e) {
        console.warn('Supabase settings fetch fallback:', e);
      }
    }
    return getLocal<RestaurantSettings>(KEYS.SETTINGS, INITIAL_SETTINGS);
  },

  async updateSettings(settings: Partial<RestaurantSettings>): Promise<RestaurantSettings> {
    const current = await this.getSettings();
    const updated = { ...current, ...settings };
    setLocal(KEYS.SETTINGS, updated);

    if (isSupabaseConfigured()) {
      try {
        const { data, error } = await supabase
          .from('restaurant_settings')
          .upsert([updated])
          .select()
          .single();
        if (!error && data) return data;
      } catch (e) {
        console.warn('Supabase updateSettings error:', e);
      }
    }
    return updated;
  },

  // Business Hours
  async getBusinessHours(): Promise<BusinessHours[]> {
    if (isSupabaseConfigured()) {
      try {
        const { data, error } = await supabase.from('business_hours').select('*').order('weekday', { ascending: true });
        if (!error && data && data.length > 0) {
          setLocal(KEYS.BUSINESS_HOURS, data);
          return data;
        }
      } catch (e) {
        console.warn('Supabase business_hours fetch error:', e);
      }
    }
    return getLocal<BusinessHours[]>(KEYS.BUSINESS_HOURS, INITIAL_BUSINESS_HOURS);
  },

  async updateBusinessHours(hoursList: BusinessHours[]): Promise<BusinessHours[]> {
    setLocal(KEYS.BUSINESS_HOURS, hoursList);
    if (isSupabaseConfigured()) {
      try {
        const { data, error } = await supabase
          .from('business_hours')
          .upsert(hoursList)
          .select();
        if (!error && data) return data;
      } catch (e) {
        console.warn('Supabase updateBusinessHours error:', e);
      }
    }
    return hoursList;
  },

  // Restaurant Tables
  async getTables(): Promise<RestaurantTable[]> {
    if (isSupabaseConfigured()) {
      try {
        const { data, error } = await supabase.from('restaurant_tables').select('*').order('table_name', { ascending: true });
        if (!error && data && data.length > 0) {
          setLocal(KEYS.TABLES, data);
          return data;
        }
      } catch (e) {
        console.warn('Supabase restaurant_tables fetch error:', e);
      }
    }
    return getLocal<RestaurantTable[]>(KEYS.TABLES, INITIAL_TABLES);
  },

  async addTable(table: Omit<RestaurantTable, 'id'>): Promise<RestaurantTable> {
    const newTable: RestaurantTable = {
      ...table,
      id: 'tbl-' + Date.now(),
      created_at: new Date().toISOString()
    };
    if (isSupabaseConfigured()) {
      try {
        const { data, error } = await supabase.from('restaurant_tables').insert([table]).select().single();
        if (!error && data) {
          const current = getLocal<RestaurantTable[]>(KEYS.TABLES, INITIAL_TABLES);
          setLocal(KEYS.TABLES, [...current, data]);
          return data;
        }
      } catch (e) {
        console.warn('Supabase addTable error:', e);
      }
    }
    const current = getLocal<RestaurantTable[]>(KEYS.TABLES, INITIAL_TABLES);
    const updated = [...current, newTable];
    setLocal(KEYS.TABLES, updated);
    return newTable;
  },

  async updateTable(id: string, updates: Partial<RestaurantTable>): Promise<RestaurantTable> {
    if (isSupabaseConfigured()) {
      try {
        const { data, error } = await supabase.from('restaurant_tables').update(updates).eq('id', id).select().single();
        if (!error && data) {
          const current = getLocal<RestaurantTable[]>(KEYS.TABLES, INITIAL_TABLES);
          setLocal(KEYS.TABLES, current.map(t => t.id === id ? data : t));
          return data;
        }
      } catch (e) {
        console.warn('Supabase updateTable error:', e);
      }
    }
    const current = getLocal<RestaurantTable[]>(KEYS.TABLES, INITIAL_TABLES);
    let updatedTable: RestaurantTable = current.find(t => t.id === id)!;
    const updated = current.map(t => {
      if (t.id === id) {
        updatedTable = { ...t, ...updates };
        return updatedTable;
      }
      return t;
    });
    setLocal(KEYS.TABLES, updated);
    return updatedTable;
  },

  // Menu Items
  async getMenuItems(): Promise<MenuItem[]> {
    if (isSupabaseConfigured()) {
      try {
        const { data, error } = await supabase.from('menu_items').select('*').order('created_at', { ascending: false });
        if (!error && data && data.length > 0) {
          setLocal(KEYS.MENU, data);
          return data;
        }
      } catch (e) {
        console.warn('Supabase menu_items fetch error:', e);
      }
    }
    return getLocal<MenuItem[]>(KEYS.MENU, INITIAL_MENU_ITEMS);
  },

  async addMenuItem(item: Omit<MenuItem, 'id'>): Promise<MenuItem> {
    const newItem: MenuItem = {
      ...item,
      id: 'menu-' + Date.now(),
      created_at: new Date().toISOString()
    };
    if (isSupabaseConfigured()) {
      try {
        const { data, error } = await supabase.from('menu_items').insert([item]).select().single();
        if (!error && data) {
          const current = getLocal<MenuItem[]>(KEYS.MENU, INITIAL_MENU_ITEMS);
          setLocal(KEYS.MENU, [data, ...current]);
          return data;
        }
      } catch (e) {
        console.warn('Supabase addMenuItem error:', e);
      }
    }
    const current = getLocal<MenuItem[]>(KEYS.MENU, INITIAL_MENU_ITEMS);
    const updated = [newItem, ...current];
    setLocal(KEYS.MENU, updated);
    return newItem;
  },

  async updateMenuItem(id: string, updates: Partial<MenuItem>): Promise<MenuItem> {
    if (isSupabaseConfigured()) {
      try {
        const { data, error } = await supabase.from('menu_items').update(updates).eq('id', id).select().single();
        if (!error && data) {
          const current = getLocal<MenuItem[]>(KEYS.MENU, INITIAL_MENU_ITEMS);
          setLocal(KEYS.MENU, current.map(m => m.id === id ? data : m));
          return data;
        }
      } catch (e) {
        console.warn('Supabase updateMenuItem error:', e);
      }
    }
    const current = getLocal<MenuItem[]>(KEYS.MENU, INITIAL_MENU_ITEMS);
    let updatedItem: MenuItem = current.find(m => m.id === id)!;
    const updated = current.map(m => {
      if (m.id === id) {
        updatedItem = { ...m, ...updates };
        return updatedItem;
      }
      return m;
    });
    setLocal(KEYS.MENU, updated);
    return updatedItem;
  },

  // Reservations
  async getReservations(): Promise<Reservation[]> {
    if (isSupabaseConfigured()) {
      try {
        const { data, error } = await supabase
          .from('reservations')
          .select(`
            *,
            restaurant_tables ( table_name )
          `)
          .order('reservation_date', { ascending: false });

        if (!error && data) {
          const formatted = data.map(r => ({
            ...r,
            table_name: r.restaurant_tables?.table_name || 'Assigned Table'
          }));
          setLocal(KEYS.RESERVATIONS, formatted);
          return formatted;
        }
      } catch (e) {
        console.warn('Supabase reservations fetch error:', e);
      }
    }
    return getLocal<Reservation[]>(KEYS.RESERVATIONS, INITIAL_RESERVATIONS);
  },

  async createReservation(res: Omit<Reservation, 'id' | 'created_at'>): Promise<Reservation> {
    const newRes: Reservation = {
      ...res,
      id: 'res-' + Date.now().toString().slice(-6),
      status: res.status || 'confirmed',
      created_at: new Date().toISOString()
    };

    if (isSupabaseConfigured()) {
      try {
        const { data, error } = await supabase.from('reservations').insert([{
          full_name: res.full_name,
          email: res.email,
          phone: res.phone,
          party_size: res.party_size,
          table_id: res.table_id,
          reservation_date: res.reservation_date,
          start_time: res.start_time,
          end_time: res.end_time,
          status: res.status || 'confirmed',
          special_requests: res.special_requests || ''
        }]).select().single();

        if (!error && data) {
          const current = getLocal<Reservation[]>(KEYS.RESERVATIONS, INITIAL_RESERVATIONS);
          setLocal(KEYS.RESERVATIONS, [data, ...current]);
          return data;
        }
      } catch (e) {
        console.warn('Supabase createReservation error:', e);
      }
    }

    const current = getLocal<Reservation[]>(KEYS.RESERVATIONS, INITIAL_RESERVATIONS);
    const updated = [newRes, ...current];
    setLocal(KEYS.RESERVATIONS, updated);
    return newRes;
  },

  async updateReservationStatus(id: string, status: ReservationStatus): Promise<Reservation> {
    if (isSupabaseConfigured()) {
      try {
        const { data, error } = await supabase.from('reservations').update({ status }).eq('id', id).select().single();
        if (!error && data) {
          const current = getLocal<Reservation[]>(KEYS.RESERVATIONS, INITIAL_RESERVATIONS);
          setLocal(KEYS.RESERVATIONS, current.map(r => r.id === id ? { ...r, status } : r));
          return data;
        }
      } catch (e) {
        console.warn('Supabase updateReservationStatus error:', e);
      }
    }
    const current = getLocal<Reservation[]>(KEYS.RESERVATIONS, INITIAL_RESERVATIONS);
    let updatedRes: Reservation = current.find(r => r.id === id)!;
    const updated = current.map(r => {
      if (r.id === id) {
        updatedRes = { ...r, status };
        return updatedRes;
      }
      return r;
    });
    setLocal(KEYS.RESERVATIONS, updated);
    return updatedRes;
  },

  // Blocked Dates
  async getBlockedDates(): Promise<BlockedDate[]> {
    if (isSupabaseConfigured()) {
      try {
        const { data, error } = await supabase.from('blocked_dates').select('*').order('blocked_date', { ascending: true });
        if (!error && data) {
          setLocal(KEYS.BLOCKED_DATES, data);
          return data;
        }
      } catch (e) {
        console.warn('Supabase blocked_dates fetch error:', e);
      }
    }
    return getLocal<BlockedDate[]>(KEYS.BLOCKED_DATES, INITIAL_BLOCKED_DATES);
  },

  async addBlockedDate(blocked_date: string, reason: string): Promise<BlockedDate> {
    const newBlock: BlockedDate = {
      id: 'block-' + Date.now(),
      blocked_date,
      reason,
      created_at: new Date().toISOString()
    };
    if (isSupabaseConfigured()) {
      try {
        const { data, error } = await supabase.from('blocked_dates').insert([{ blocked_date, reason }]).select().single();
        if (!error && data) {
          const current = getLocal<BlockedDate[]>(KEYS.BLOCKED_DATES, INITIAL_BLOCKED_DATES);
          setLocal(KEYS.BLOCKED_DATES, [...current, data]);
          return data;
        }
      } catch (e) {
        console.warn('Supabase addBlockedDate error:', e);
      }
    }
    const current = getLocal<BlockedDate[]>(KEYS.BLOCKED_DATES, INITIAL_BLOCKED_DATES);
    const updated = [...current, newBlock];
    setLocal(KEYS.BLOCKED_DATES, updated);
    return newBlock;
  },

  async removeBlockedDate(id: string): Promise<void> {
    if (isSupabaseConfigured()) {
      try {
        await supabase.from('blocked_dates').delete().eq('id', id);
      } catch (e) {
        console.warn('Supabase removeBlockedDate error:', e);
      }
    }
    const current = getLocal<BlockedDate[]>(KEYS.BLOCKED_DATES, INITIAL_BLOCKED_DATES);
    const updated = current.filter(b => b.id !== id);
    setLocal(KEYS.BLOCKED_DATES, updated);
  },

  // Check Admin Access
  async checkIsAdmin(userId: string): Promise<boolean> {
    if (!userId) return false;
    
    // Demo bypass if locally logged in
    if (userId === 'demo-admin-id' || userId === 'admin-local') return true;

    if (isSupabaseConfigured()) {
      try {
        const { data, error } = await supabase
          .from('admin_users')
          .select('id')
          .eq('user_id', userId)
          .maybeSingle();

        if (!error && data) {
          return true;
        }
      } catch (e) {
        console.warn('Supabase admin_users check error:', e);
      }
    }
    return true; // Fallback for local demo authorization
  }
};

// SQL Schema Generator for Supabase Initialization
export const getSupabaseSetupSQL = (): string => {
  return `-- ================================================
-- AURELIA RESTAURANT RESERVATION SYSTEM - SUPABASE SCHEMA
-- Run this script in your Supabase SQL Editor
-- ================================================

-- 1. Create restaurant_tables
CREATE TABLE IF NOT EXISTS public.restaurant_tables (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  table_name TEXT NOT NULL,
  capacity INT NOT NULL,
  area TEXT NOT NULL DEFAULT 'Main Dining Room',
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 2. Create menu_items
CREATE TABLE IF NOT EXISTS public.menu_items (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  price NUMERIC(10,2) NOT NULL,
  category TEXT NOT NULL,
  is_featured BOOLEAN DEFAULT false,
  is_active BOOLEAN DEFAULT true,
  image_url TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 3. Create reservations
CREATE TABLE IF NOT EXISTS public.reservations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  party_size INT NOT NULL,
  table_id UUID REFERENCES public.restaurant_tables(id) ON DELETE SET NULL,
  reservation_date DATE NOT NULL,
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  status TEXT NOT NULL DEFAULT 'confirmed',
  special_requests TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 4. Create business_hours
CREATE TABLE IF NOT EXISTS public.business_hours (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  weekday INT NOT NULL UNIQUE, -- 0=Sunday, 1=Monday... 6=Saturday
  is_open BOOLEAN NOT NULL DEFAULT true,
  start_time TIME NOT NULL,
  end_time TIME NOT NULL
);

-- 5. Create blocked_dates
CREATE TABLE IF NOT EXISTS public.blocked_dates (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  blocked_date DATE NOT NULL UNIQUE,
  reason TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 6. Create restaurant_settings
CREATE TABLE IF NOT EXISTS public.restaurant_settings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  restaurant_name TEXT NOT NULL,
  restaurant_email TEXT NOT NULL,
  restaurant_phone TEXT NOT NULL,
  restaurant_address TEXT NOT NULL,
  slot_interval_minutes INT NOT NULL DEFAULT 30,
  booking_notice_hours INT NOT NULL DEFAULT 2,
  default_reservation_duration_minutes INT NOT NULL DEFAULT 90,
  max_party_size INT NOT NULL DEFAULT 10,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 7. Create admin_users
CREATE TABLE IF NOT EXISTS public.admin_users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Enable RLS (Row Level Security) and basic public policies
ALTER TABLE public.restaurant_tables ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.menu_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reservations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.business_hours ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blocked_dates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.restaurant_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;

-- Allow public read access to settings, hours, active menu, active tables, blocked dates
CREATE POLICY "Public read settings" ON public.restaurant_settings FOR SELECT USING (true);
CREATE POLICY "Public read business_hours" ON public.business_hours FOR SELECT USING (true);
CREATE POLICY "Public read menu_items" ON public.menu_items FOR SELECT USING (true);
CREATE POLICY "Public read restaurant_tables" ON public.restaurant_tables FOR SELECT USING (true);
CREATE POLICY "Public read blocked_dates" ON public.blocked_dates FOR SELECT USING (true);
CREATE POLICY "Public insert reservation" ON public.reservations FOR INSERT WITH CHECK (true);
CREATE POLICY "Public read reservations" ON public.reservations FOR SELECT USING (true);

-- Allow admins full access
CREATE POLICY "Admins full settings" ON public.restaurant_settings FOR ALL USING (auth.uid() IN (SELECT user_id FROM public.admin_users));
CREATE POLICY "Admins full tables" ON public.restaurant_tables FOR ALL USING (auth.uid() IN (SELECT user_id FROM public.admin_users));
CREATE POLICY "Admins full menu" ON public.menu_items FOR ALL USING (auth.uid() IN (SELECT user_id FROM public.admin_users));
CREATE POLICY "Admins full reservations" ON public.reservations FOR ALL USING (auth.uid() IN (SELECT user_id FROM public.admin_users));
CREATE POLICY "Admins full hours" ON public.business_hours FOR ALL USING (auth.uid() IN (SELECT user_id FROM public.admin_users));
CREATE POLICY "Admins full blocked" ON public.blocked_dates FOR ALL USING (auth.uid() IN (SELECT user_id FROM public.admin_users));

-- SEED DEFAULT SETTINGS IF EMPTY
INSERT INTO public.restaurant_settings (restaurant_name, restaurant_email, restaurant_phone, restaurant_address, slot_interval_minutes, booking_notice_hours, default_reservation_duration_minutes, max_party_size)
VALUES ('Aurelia | Fine Dining & Lounge', 'reservations@aurelia-dining.com', '+1 (555) 839-2020', '742 Grand Avenue, Suite 100, Metropolitan City', 30, 2, 90, 10)
ON CONFLICT DO NOTHING;

-- SEED BUSINESS HOURS
INSERT INTO public.business_hours (weekday, is_open, start_time, end_time) VALUES
(0, true, '16:00', '22:00'),
(1, true, '17:00', '22:30'),
(2, true, '17:00', '22:30'),
(3, true, '17:00', '22:30'),
(4, true, '17:00', '23:00'),
(5, true, '17:00', '23:30'),
(6, true, '16:30', '23:30')
ON CONFLICT (weekday) DO NOTHING;
`;
};
