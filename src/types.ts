export interface RestaurantTable {
  id: string;
  table_name: string;
  capacity: number;
  area: string;
  is_active: boolean;
  created_at?: string;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  is_featured: boolean;
  is_active: boolean;
  created_at?: string;
  image_url?: string;
}

export type ReservationStatus = 'pending' | 'confirmed' | 'cancelled' | 'completed';

export interface Reservation {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  party_size: number;
  table_id: string;
  reservation_date: string; // YYYY-MM-DD
  start_time: string; // HH:mm or HH:mm:ss
  end_time: string; // HH:mm or HH:mm:ss
  status: ReservationStatus;
  special_requests?: string;
  created_at?: string;
  // Joined or calculated fields for display
  table_name?: string;
}

export interface BusinessHours {
  id: string;
  weekday: number; // 0 = Sunday, 1 = Monday, ... 6 = Saturday
  is_open: boolean;
  start_time: string; // HH:mm
  end_time: string; // HH:mm
}

export interface BlockedDate {
  id: string;
  blocked_date: string; // YYYY-MM-DD
  reason: string;
  created_at?: string;
}

export interface RestaurantSettings {
  id: string;
  restaurant_name: string;
  restaurant_email: string;
  restaurant_phone: string;
  restaurant_address: string;
  slot_interval_minutes: number;
  booking_notice_hours: number;
  default_reservation_duration_minutes: number;
  max_party_size: number;
  created_at?: string;
}

export interface AdminUser {
  id: string;
  user_id: string;
  created_at?: string;
}

export interface TimeSlot {
  start: Date;
  end: Date;
  label: string; // e.g., "6:30 PM"
  timeString: string; // e.g. "18:30"
  tableId: string;
  tableName: string;
}
