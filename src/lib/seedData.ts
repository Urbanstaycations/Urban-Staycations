import { 
  RestaurantTable, 
  MenuItem, 
  Reservation, 
  BusinessHours, 
  BlockedDate, 
  RestaurantSettings 
} from '../types';

export const INITIAL_SETTINGS: RestaurantSettings = {
  id: 'default-settings-id',
  restaurant_name: 'Aurelia | Fine Dining & Lounge',
  restaurant_email: 'reservations@aurelia-dining.com',
  restaurant_phone: '+1 (555) 839-2020',
  restaurant_address: '742 Grand Avenue, Suite 100, Metropolitan City',
  slot_interval_minutes: 30,
  booking_notice_hours: 2,
  default_reservation_duration_minutes: 90,
  max_party_size: 10,
  created_at: new Date().toISOString()
};

export const INITIAL_BUSINESS_HOURS: BusinessHours[] = [
  { id: 'bh-0', weekday: 0, is_open: true, start_time: '16:00', end_time: '22:00' }, // Sunday
  { id: 'bh-1', weekday: 1, is_open: true, start_time: '17:00', end_time: '22:30' }, // Monday
  { id: 'bh-2', weekday: 2, is_open: true, start_time: '17:00', end_time: '22:30' }, // Tuesday
  { id: 'bh-3', weekday: 3, is_open: true, start_time: '17:00', end_time: '22:30' }, // Wednesday
  { id: 'bh-4', weekday: 4, is_open: true, start_time: '17:00', end_time: '23:00' }, // Thursday
  { id: 'bh-5', weekday: 5, is_open: true, start_time: '17:00', end_time: '23:30' }, // Friday
  { id: 'bh-6', weekday: 6, is_open: true, start_time: '16:30', end_time: '23:30' }, // Saturday
];

export const INITIAL_TABLES: RestaurantTable[] = [
  { id: 'tbl-1', table_name: 'Table 101 (Main Salon)', capacity: 2, area: 'Main Dining Room', is_active: true },
  { id: 'tbl-2', table_name: 'Table 102 (Main Salon)', capacity: 2, area: 'Main Dining Room', is_active: true },
  { id: 'tbl-3', table_name: 'Table 201 (Window Alcove)', capacity: 4, area: 'Main Dining Room', is_active: true },
  { id: 'tbl-4', table_name: 'Table 202 (Window Alcove)', capacity: 4, area: 'Main Dining Room', is_active: true },
  { id: 'tbl-5', table_name: 'Chef’s Counter 1', capacity: 2, area: 'Chef’s Bar', is_active: true },
  { id: 'tbl-6', table_name: 'Patio Terrace 1', capacity: 4, area: 'Garden Terrace', is_active: true },
  { id: 'tbl-7', table_name: 'The Gold Booth', capacity: 6, area: 'Private Lounge', is_active: true },
  { id: 'tbl-8', table_name: 'Private Salon Aurelia', capacity: 10, area: 'Private Salon', is_active: true },
];

export const INITIAL_MENU_ITEMS: MenuItem[] = [
  {
    id: 'menu-1',
    name: 'Pan-Seared Hokkaido Scallops',
    description: 'Crispy sunchoke puree, brown butter truffle emulsion, pickled sea fennel, and gold leaf.',
    price: 34,
    category: 'Starters',
    is_featured: true,
    is_active: true,
    image_url: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'menu-2',
    name: 'Wagyu Beef Tartare',
    description: 'Hand-cut A5 Japanese Wagyu, cured egg yolk, shallot crisp, caper berries, and house brioche.',
    price: 38,
    category: 'Starters',
    is_featured: true,
    is_active: true,
    image_url: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'menu-3',
    name: 'Dry-Aged Prime Duck Breast',
    description: 'Roasted over cherrywood, caramelized heirloom carrots, spiced blackberry reduction, and braised endive.',
    price: 58,
    category: 'Main Courses',
    is_featured: true,
    is_active: true,
    image_url: 'https://images.unsplash.com/photo-1514944288352-fffac99f0bdf?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'menu-4',
    name: 'Butter-Poached Maine Lobster',
    description: 'Saffron risotto, charred baby leeks, sea urchin emulsion, and preserved lemon chervil oil.',
    price: 68,
    category: 'Main Courses',
    is_featured: true,
    is_active: true,
    image_url: 'https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'menu-5',
    name: 'Wild Morel & Black Truffle Tagliatelle',
    description: 'Handmade egg pasta, aged Parmigiano-Reggiano cream, shaved winter black truffles, and chervil.',
    price: 46,
    category: 'Main Courses',
    is_featured: false,
    is_active: true,
    image_url: 'https://images.unsplash.com/photo-1621996346565-e3d5d6281288?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'menu-6',
    name: 'Valrhona Chocolate Sphere',
    description: '70% Guanaja dark chocolate shell, smoked caramel mousse, hazelnut crunch, and hot bourbon ganache pours.',
    price: 22,
    category: 'Desserts',
    is_featured: true,
    is_active: true,
    image_url: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'menu-7',
    name: 'The Golden Aurelia Cocktail',
    description: 'Aged Japanese Whiskey, saffron honey syrup, aromatic bitters, smoked rosemary, 24k edible flakes.',
    price: 26,
    category: 'Signature Drinks',
    is_featured: true,
    is_active: true,
    image_url: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=800'
  }
];

export const INITIAL_RESERVATIONS: Reservation[] = [
  {
    id: 'res-101',
    full_name: 'Victoria Vance',
    email: 'victoria.vance@example.com',
    phone: '+1 (555) 912-4011',
    party_size: 2,
    table_id: 'tbl-1',
    reservation_date: new Date().toISOString().split('T')[0],
    start_time: '18:30',
    end_time: '20:00',
    status: 'confirmed',
    special_requests: 'Anniversary celebration, romantic corner table preferred.',
    created_at: new Date(Date.now() - 86400000 * 2).toISOString()
  },
  {
    id: 'res-102',
    full_name: 'Marcus Sterling',
    email: 'marcus.s@sterlingcap.com',
    phone: '+1 (555) 882-3900',
    party_size: 4,
    table_id: 'tbl-3',
    reservation_date: new Date().toISOString().split('T')[0],
    start_time: '19:30',
    end_time: '21:00',
    status: 'pending',
    special_requests: 'Business dinner, quiet table required.',
    created_at: new Date(Date.now() - 3600000 * 5).toISOString()
  },
  {
    id: 'res-103',
    full_name: 'Evelyn Montgomery',
    email: 'evelyn.montgomery@artsguild.org',
    phone: '+1 (555) 420-1928',
    party_size: 6,
    table_id: 'tbl-7',
    reservation_date: new Date(Date.now() + 86400000).toISOString().split('T')[0],
    start_time: '20:00',
    end_time: '21:30',
    status: 'confirmed',
    special_requests: 'Gluten-free menu options for 2 guests.',
    created_at: new Date(Date.now() - 86400000).toISOString()
  }
];

export const INITIAL_BLOCKED_DATES: BlockedDate[] = [
  {
    id: 'block-1',
    blocked_date: new Date(Date.now() + 86400000 * 14).toISOString().split('T')[0],
    reason: 'Private Executive Gala & Winery Takeover',
    created_at: new Date().toISOString()
  }
];

export const INITIAL_ADMIN_USERS = [
  {
    id: 'admin-rec-1',
    user_id: 'demo-admin-id',
    created_at: new Date().toISOString()
  }
];
