import React, { useState, useEffect } from 'react';
import { 
  RestaurantTable, 
  MenuItem, 
  Reservation, 
  BusinessHours, 
  BlockedDate, 
  RestaurantSettings 
} from './types';
import { dataService } from './lib/dataService';
import { supabase, isSupabaseConfigured } from './lib/supabase';

// Public Components
import { Navbar } from './components/public/Navbar';
import { Hero } from './components/public/Hero';
import { MenuHighlights } from './components/public/MenuHighlights';
import { Atmosphere } from './components/public/Atmosphere';
import { ReservationSection } from './components/public/ReservationSection';
import { Footer } from './components/public/Footer';

// Admin Components
import { AdminLogin } from './components/admin/AdminLogin';
import { AdminLayout, AdminTab } from './components/admin/AdminLayout';
import { OverviewPage } from './components/admin/OverviewPage';
import { ReservationsPage } from './components/admin/ReservationsPage';
import { TablesPage } from './components/admin/TablesPage';
import { MenuPage } from './components/admin/MenuPage';
import { BusinessHoursPage } from './components/admin/BusinessHoursPage';
import { BlockedDatesPage } from './components/admin/BlockedDatesPage';
import { SettingsPage } from './components/admin/SettingsPage';

export default function App() {
  // Main Navigation View
  const [viewMode, setViewMode] = useState<'public' | 'admin_login' | 'admin_dashboard'>('public');
  const [adminTab, setAdminTab] = useState<AdminTab>('overview');
  const [adminUser, setAdminUser] = useState<{ id: string; email: string } | null>(null);

  // Application Master Data
  const [settings, setSettings] = useState<RestaurantSettings | null>(null);
  const [businessHours, setBusinessHours] = useState<BusinessHours[]>([]);
  const [tables, setTables] = useState<RestaurantTable[]>([]);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [blockedDates, setBlockedDates] = useState<BlockedDate[]>([]);
  
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Quick Hero Search pre-fills
  const [quickPartySize, setQuickPartySize] = useState<number>(2);
  const [quickDate, setQuickDate] = useState<string>(new Date().toISOString().split('T')[0]);

  // Load All Data
  const loadMasterData = async () => {
    try {
      const [
        fetchedSettings,
        fetchedHours,
        fetchedTables,
        fetchedMenu,
        fetchedRes,
        fetchedBlocked
      ] = await Promise.all([
        dataService.getSettings(),
        dataService.getBusinessHours(),
        dataService.getTables(),
        dataService.getMenuItems(),
        dataService.getReservations(),
        dataService.getBlockedDates()
      ]);

      setSettings(fetchedSettings);
      setBusinessHours(fetchedHours);
      setTables(fetchedTables);
      setMenuItems(fetchedMenu);
      setReservations(fetchedRes);
      setBlockedDates(fetchedBlocked);
    } catch (e) {
      console.error('Error loading master data:', e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadMasterData();

    // Check existing Supabase session if configured
    if (isSupabaseConfigured()) {
      supabase.auth.getSession().then(async ({ data: { session } }) => {
        if (session?.user) {
          const isAdmin = await dataService.checkIsAdmin(session.user.id);
          if (isAdmin) {
            setAdminUser({ id: session.user.id, email: session.user.email || 'admin@aurelia-dining.com' });
          }
        }
      });
    }
  }, []);

  const handleQuickSearch = (partySize: number, date: string) => {
    setQuickPartySize(partySize);
    setQuickDate(date);
    const elem = document.getElementById('reserve');
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToReserve = () => {
    const elem = document.getElementById('reserve');
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleAdminSuccess = (userId: string, email: string) => {
    setAdminUser({ id: userId, email });
    setViewMode('admin_dashboard');
  };

  const handleSignOut = async () => {
    if (isSupabaseConfigured()) {
      await supabase.auth.signOut();
    }
    setAdminUser(null);
    setViewMode('public');
  };

  if (isLoading || !settings) {
    return (
      <div className="min-h-screen bg-[#120E0D] text-[#FDFBF7] flex flex-col items-center justify-center p-4">
        <div className="w-12 h-12 rounded-full border-2 border-[#D4AF37] border-t-transparent animate-spin mb-4" />
        <span className="font-serif text-lg text-[#E8DCC4] tracking-widest uppercase">Aurelia Fine Dining</span>
        <span className="text-xs text-[#C5A059] mt-1 font-light">Loading Gastronomic Reservation Experience...</span>
      </div>
    );
  }

  // Render Admin Login
  if (viewMode === 'admin_login') {
    return (
      <AdminLogin
        onSuccess={handleAdminSuccess}
        onBackToPublic={() => setViewMode('public')}
      />
    );
  }

  // Render Admin Dashboard
  if (viewMode === 'admin_dashboard' && adminUser) {
    return (
      <AdminLayout
        currentTab={adminTab}
        onTabChange={(tab) => setAdminTab(tab)}
        adminEmail={adminUser.email}
        settings={settings}
        onSignOut={handleSignOut}
        onViewPublic={() => setViewMode('public')}
      >
        {adminTab === 'overview' && (
          <OverviewPage
            reservations={reservations}
            tables={tables}
            menuItems={menuItems}
            settings={settings}
            onNavigate={(tab) => setAdminTab(tab)}
          />
        )}

        {adminTab === 'reservations' && (
          <ReservationsPage
            reservations={reservations}
            tables={tables}
            settings={settings}
            onRefresh={loadMasterData}
          />
        )}

        {adminTab === 'tables' && (
          <TablesPage
            tables={tables}
            onRefresh={loadMasterData}
          />
        )}

        {adminTab === 'menu' && (
          <MenuPage
            menuItems={menuItems}
            onRefresh={loadMasterData}
          />
        )}

        {adminTab === 'hours' && (
          <BusinessHoursPage
            businessHours={businessHours}
            onRefresh={loadMasterData}
          />
        )}

        {adminTab === 'blocked' && (
          <BlockedDatesPage
            blockedDates={blockedDates}
            onRefresh={loadMasterData}
          />
        )}

        {adminTab === 'settings' && (
          <SettingsPage
            settings={settings}
            onRefresh={loadMasterData}
          />
        )}
      </AdminLayout>
    );
  }

  // Render Public Website
  return (
    <div className="min-h-screen bg-[#120E0D] text-[#FDFBF7] selection:bg-[#D4AF37] selection:text-[#120E0D]">
      
      {/* Navbar */}
      <Navbar
        settings={settings}
        onBookClick={scrollToReserve}
        onAdminClick={() => {
          if (adminUser) {
            setViewMode('admin_dashboard');
          } else {
            setViewMode('admin_login');
          }
        }}
      />

      {/* Hero Section */}
      <Hero
        settings={settings}
        onQuickSearch={handleQuickSearch}
      />

      {/* Menu Highlights Section */}
      <MenuHighlights
        menuItems={menuItems}
      />

      {/* Atmosphere & Story Section */}
      <Atmosphere />

      {/* Reservation Booking Section */}
      <ReservationSection
        settings={settings}
        businessHours={businessHours}
        blockedDates={blockedDates}
        tables={tables}
        reservations={reservations}
        initialPartySize={quickPartySize}
        initialDate={quickDate}
        onReservationCreated={loadMasterData}
      />

      {/* Footer */}
      <Footer
        settings={settings}
        businessHours={businessHours}
        onAdminClick={() => {
          if (adminUser) {
            setViewMode('admin_dashboard');
          } else {
            setViewMode('admin_login');
          }
        }}
      />

    </div>
  );
}
