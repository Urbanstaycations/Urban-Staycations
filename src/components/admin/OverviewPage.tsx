import React from 'react';
import { 
  Reservation, 
  RestaurantTable, 
  MenuItem, 
  RestaurantSettings 
} from '../../types';
import { 
  CalendarCheck, 
  Clock, 
  Grid3X3, 
  UtensilsCrossed, 
  Users, 
  CheckCircle2, 
  XCircle, 
  ArrowUpRight,
  Sparkles
} from 'lucide-react';

interface OverviewPageProps {
  reservations: Reservation[];
  tables: RestaurantTable[];
  menuItems: MenuItem[];
  settings: RestaurantSettings;
  onNavigate: (tab: any) => void;
}

export const OverviewPage: React.FC<OverviewPageProps> = ({
  reservations,
  tables,
  menuItems,
  settings,
  onNavigate
}) => {
  const todayStr = new Date().toISOString().split('T')[0];

  const todayReservations = reservations.filter(r => r.reservation_date === todayStr && r.status !== 'cancelled');
  const pendingReservations = reservations.filter(r => r.status === 'pending');
  const activeTables = tables.filter(t => t.is_active);
  const totalCapacity = activeTables.reduce((acc, t) => acc + t.capacity, 0);
  const featuredMenu = menuItems.filter(m => m.is_active && m.is_featured);

  return (
    <div className="space-y-8 animate-fadeIn">
      
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-[#2A201C] via-[#1A1412] to-[#2A201C] border border-[#3A2E2B] rounded-3xl p-6 sm:p-8 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#120E0D] border border-[#3A2E2B] text-[#D4AF37] text-xs font-semibold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5" /> Executive Summary
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#FDFBF7]">
              Welcome back to {settings.restaurant_name}
            </h3>
            <p className="text-xs sm:text-sm text-[#E8DCC4]/70 mt-1 font-light max-w-xl">
              You have <span className="text-[#D4AF37] font-semibold">{todayReservations.length} reservations</span> scheduled for today. <span className="text-[#D4AF37] font-semibold">{pendingReservations.length}</span> pending confirmation.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => onNavigate('reservations')}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-[#120E0D] font-bold text-xs uppercase tracking-wider hover:brightness-110 shadow-lg transition-all flex items-center gap-1.5"
            >
              Manage Reservations <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        <div className="bg-[#1A1412] border border-[#2A201C] rounded-2xl p-5 shadow-xl flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase tracking-wider font-semibold text-[#C5A059]">Today's Guests</span>
            <div className="font-serif text-3xl font-bold text-[#FDFBF7] mt-1">
              {todayReservations.reduce((sum, r) => sum + r.party_size, 0)}
            </div>
            <span className="text-[11px] text-[#E8DCC4]/60 block mt-1">Across {todayReservations.length} bookings</span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37]">
            <CalendarCheck className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-[#1A1412] border border-[#2A201C] rounded-2xl p-5 shadow-xl flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase tracking-wider font-semibold text-[#C5A059]">Pending Approvals</span>
            <div className="font-serif text-3xl font-bold text-amber-400 mt-1">
              {pendingReservations.length}
            </div>
            <span className="text-[11px] text-[#E8DCC4]/60 block mt-1">Action required</span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <Clock className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-[#1A1412] border border-[#2A201C] rounded-2xl p-5 shadow-xl flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase tracking-wider font-semibold text-[#C5A059]">Active Dining Tables</span>
            <div className="font-serif text-3xl font-bold text-[#FDFBF7] mt-1">
              {activeTables.length}
            </div>
            <span className="text-[11px] text-[#E8DCC4]/60 block mt-1">Total Capacity: {totalCapacity} seats</span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37]">
            <Grid3X3 className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-[#1A1412] border border-[#2A201C] rounded-2xl p-5 shadow-xl flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase tracking-wider font-semibold text-[#C5A059]">Featured Menu Dishes</span>
            <div className="font-serif text-3xl font-bold text-[#FDFBF7] mt-1">
              {featuredMenu.length}
            </div>
            <span className="text-[11px] text-[#E8DCC4]/60 block mt-1">Publicly displayed</span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37]">
            <UtensilsCrossed className="w-6 h-6" />
          </div>
        </div>

      </div>

      {/* Today's Schedule Table */}
      <div className="bg-[#1A1412] border border-[#2A201C] rounded-2xl p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="font-serif text-lg font-bold text-[#FDFBF7]">Today's Seating Schedule ({todayStr})</h4>
            <p className="text-xs text-[#E8DCC4]/60">Real-time table allocations for today's guests</p>
          </div>
          <button
            onClick={() => onNavigate('reservations')}
            className="text-xs text-[#C5A059] hover:text-[#D4AF37] font-semibold flex items-center gap-1"
          >
            View All <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {todayReservations.length === 0 ? (
          <div className="p-8 text-center text-xs text-[#E8DCC4]/50 border border-dashed border-[#2A201C] rounded-xl">
            No reservations scheduled for today.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#120E0D] text-[#C5A059] uppercase tracking-wider text-[10px] font-bold">
                <tr>
                  <th className="p-3 rounded-l-xl">Time</th>
                  <th className="p-3">Guest Name</th>
                  <th className="p-3">Party Size</th>
                  <th className="p-3">Assigned Table</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 rounded-r-xl">Special Requests</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2A201C]">
                {todayReservations.map((res) => (
                  <tr key={res.id} className="hover:bg-[#2A201C]/50 transition-colors">
                    <td className="p-3 font-semibold text-[#D4AF37]">{res.start_time} - {res.end_time}</td>
                    <td className="p-3 font-medium text-[#FDFBF7]">{res.full_name} ({res.phone})</td>
                    <td className="p-3 text-[#E8DCC4]">{res.party_size} guests</td>
                    <td className="p-3 font-medium text-[#D4AF37]">{res.table_name || 'Assigned Table'}</td>
                    <td className="p-3">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        res.status === 'confirmed' ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' :
                        res.status === 'pending' ? 'bg-amber-950 text-amber-400 border border-amber-800' :
                        'bg-slate-900 text-slate-300 border border-slate-700'
                      }`}>
                        {res.status}
                      </span>
                    </td>
                    <td className="p-3 text-[#E8DCC4]/70 italic truncate max-w-xs">{res.special_requests || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
};
