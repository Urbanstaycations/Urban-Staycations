import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  CalendarCheck, 
  UtensilsCrossed, 
  Grid3X3, 
  Clock, 
  CalendarX, 
  Settings, 
  LogOut, 
  ExternalLink, 
  Shield, 
  Menu, 
  X,
  Bell
} from 'lucide-react';
import { RestaurantSettings } from '../../types';

export type AdminTab = 
  | 'overview' 
  | 'reservations' 
  | 'tables' 
  | 'menu' 
  | 'hours' 
  | 'blocked' 
  | 'settings';

interface AdminLayoutProps {
  currentTab: AdminTab;
  onTabChange: (tab: AdminTab) => void;
  adminEmail: string;
  settings: RestaurantSettings;
  onSignOut: () => void;
  onViewPublic: () => void;
  children: React.ReactNode;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({
  currentTab,
  onTabChange,
  adminEmail,
  settings,
  onSignOut,
  onViewPublic,
  children
}) => {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const navigation = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'reservations', label: 'Reservations', icon: CalendarCheck },
    { id: 'tables', label: 'Restaurant Tables', icon: Grid3X3 },
    { id: 'menu', label: 'Menu Items', icon: UtensilsCrossed },
    { id: 'hours', label: 'Business Hours', icon: Clock },
    { id: 'blocked', label: 'Blocked Dates', icon: CalendarX },
    { id: 'settings', label: 'Restaurant Settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#120E0D] text-[#FDFBF7] flex flex-col md:flex-row [color-scheme:dark]">
      
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex md:w-64 bg-[#1A1412] border-r border-[#2A201C] flex-col justify-between shrink-0">
        <div>
          {/* Brand Header */}
          <div className="p-6 border-b border-[#2A201C] flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#D4AF37] to-[#8B6508] p-0.5 shadow-md">
              <div className="w-full h-full bg-[#120E0D] rounded-[10px] flex items-center justify-center text-[#D4AF37]">
                <Shield className="w-4 h-4" />
              </div>
            </div>
            <div>
              <h1 className="font-serif font-bold text-base text-[#FDFBF7] truncate max-w-[150px]">
                {settings.restaurant_name || 'Aurelia'}
              </h1>
              <span className="block text-[10px] text-[#C5A059] uppercase tracking-widest font-semibold">
                Manager Portal
              </span>
            </div>
          </div>

          {/* Nav Items */}
          <nav className="p-4 space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onTabChange(item.id as AdminTab)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold tracking-wider transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-[#120E0D] shadow-lg shadow-[#D4AF37]/15'
                      : 'text-[#E8DCC4]/70 hover:text-[#FDFBF7] hover:bg-[#2A201C]'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-[#120E0D]' : 'text-[#C5A059]'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom User Area */}
        <div className="p-4 border-t border-[#2A201C] space-y-3">
          <button
            onClick={onViewPublic}
            className="w-full py-2.5 px-3 rounded-xl bg-[#2A201C] hover:bg-[#3A2E2B] text-[#E8DCC4] text-xs font-medium border border-[#3A2E2B] transition-colors flex items-center justify-center gap-2"
          >
            <ExternalLink className="w-3.5 h-3.5 text-[#D4AF37]" /> View Public Website
          </button>

          <div className="flex items-center justify-between pt-2">
            <div className="truncate pr-2">
              <span className="block text-[10px] text-[#C5A059] uppercase tracking-wider font-semibold">Logged in as</span>
              <span className="block text-xs font-medium text-[#FDFBF7] truncate">{adminEmail}</span>
            </div>
            <button
              onClick={onSignOut}
              className="p-2 text-[#E8DCC4]/60 hover:text-red-400 hover:bg-red-950/40 rounded-lg transition-colors"
              title="Sign Out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Top Header */}
      <div className="md:hidden bg-[#1A1412] border-b border-[#2A201C] p-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Shield className="w-5 h-5 text-[#D4AF37]" />
          <span className="font-serif font-bold text-sm text-[#FDFBF7]">{settings.restaurant_name}</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={onViewPublic}
            className="p-2 text-[#C5A059] hover:text-[#FDFBF7]"
            title="View Site"
          >
            <ExternalLink className="w-4 h-4" />
          </button>
          <button
            onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
            className="p-2 text-[#E8DCC4]"
          >
            {mobileSidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileSidebarOpen && (
        <div className="md:hidden bg-[#1A1412] border-b border-[#2A201C] p-4 space-y-2">
          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  onTabChange(item.id as AdminTab);
                  setMobileSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold ${
                  isActive ? 'bg-[#D4AF37] text-[#120E0D]' : 'text-[#E8DCC4]'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
          <div className="pt-4 border-t border-[#2A201C] flex items-center justify-between">
            <span className="text-xs text-[#E8DCC4]/70">{adminEmail}</span>
            <button onClick={onSignOut} className="text-xs text-red-400 font-semibold">Sign Out</button>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 bg-[#120E0D] overflow-y-auto">
        
        {/* Top Header Bar */}
        <header className="sticky top-0 z-30 bg-[#120E0D]/90 backdrop-blur-md border-b border-[#2A201C] px-6 py-4 flex items-center justify-between">
          <div>
            <h2 className="font-serif text-xl font-bold text-[#FDFBF7] capitalize">
              {navigation.find(n => n.id === currentTab)?.label || 'Dashboard'}
            </h2>
            <p className="text-xs text-[#E8DCC4]/60">
              Aurelia Restaurant Management Console
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#1A1412] border border-[#2A201C] text-xs text-[#C5A059]">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Live System Connected</span>
            </div>
          </div>
        </header>

        {/* Page Content Body */}
        <div className="p-6 max-w-7xl mx-auto">
          {children}
        </div>

      </main>

    </div>
  );
};
