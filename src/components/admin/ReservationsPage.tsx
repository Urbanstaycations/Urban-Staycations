import React, { useState } from 'react';
import { Reservation, RestaurantTable, ReservationStatus, RestaurantSettings } from '../../types';
import { dataService } from '../../lib/dataService';
import { 
  Search, 
  Plus, 
  Filter, 
  Calendar, 
  Clock, 
  Users, 
  Phone, 
  Mail, 
  MessageSquare, 
  CheckCircle2, 
  XCircle, 
  Clock3, 
  X,
  FileText
} from 'lucide-react';

interface ReservationsPageProps {
  reservations: Reservation[];
  tables: RestaurantTable[];
  settings: RestaurantSettings;
  onRefresh: () => void;
}

export const ReservationsPage: React.FC<ReservationsPageProps> = ({
  reservations,
  tables,
  settings,
  onRefresh
}) => {
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [modalOpen, setModalOpen] = useState<boolean>(false);

  // Manual Reservation Form State
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [partySize, setPartySize] = useState(2);
  const [tableId, setTableId] = useState('');
  const [resDate, setResDate] = useState(new Date().toISOString().split('T')[0]);
  const [startTime, setStartTime] = useState('18:00');
  const [specialRequests, setSpecialRequests] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Filter logic
  const filtered = reservations.filter((r) => {
    const matchesStatus = statusFilter === 'all' || r.status === statusFilter;
    const q = searchQuery.toLowerCase().trim();
    const matchesQuery = !q || (
      r.full_name.toLowerCase().includes(q) ||
      r.email.toLowerCase().includes(q) ||
      r.phone.includes(q) ||
      r.id.toLowerCase().includes(q)
    );
    return matchesStatus && matchesQuery;
  });

  const handleStatusUpdate = async (id: string, newStatus: ReservationStatus) => {
    try {
      await dataService.updateReservationStatus(id, newStatus);
      onRefresh();
    } catch (e) {
      console.error('Error updating reservation status:', e);
    }
  };

  const handleCreateManualBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !phone || !resDate || !startTime) return;

    setIsSubmitting(true);
    try {
      // Calculate end time
      const [h, m] = startTime.split(':').map(Number);
      const date = new Date(2000, 0, 1, h, m + (settings.default_reservation_duration_minutes || 90));
      const endH = date.getHours().toString().padStart(2, '0');
      const endM = date.getMinutes().toString().padStart(2, '0');
      const endTime = `${endH}:${endM}`;

      const assignedTable = tableId || (tables.find(t => t.capacity >= partySize && t.is_active)?.id || tables[0]?.id);

      await dataService.createReservation({
        full_name: fullName.trim(),
        email: email.trim() || 'walkin@aurelia-dining.com',
        phone: phone.trim(),
        party_size: Number(partySize),
        table_id: assignedTable,
        reservation_date: resDate,
        start_time: startTime,
        end_time: endTime,
        status: 'confirmed',
        special_requests: specialRequests.trim()
      });

      setModalOpen(false);
      // Reset form
      setFullName('');
      setEmail('');
      setPhone('');
      setSpecialRequests('');
      onRefresh();
    } catch (e) {
      console.error('Error creating manual reservation:', e);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* Controls Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-[#1A1412] p-4 rounded-2xl border border-[#2A201C] shadow-xl">
        
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#C5A059] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by guest name, phone, email, or ref..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#120E0D] border border-[#3A2E2B] rounded-xl pl-10 pr-4 py-2.5 text-xs text-[#FDFBF7] focus:border-[#D4AF37] focus:outline-none placeholder-[#E8DCC4]/30"
          />
        </div>

        {/* Filter Pills & Add Button */}
        <div className="flex flex-wrap items-center gap-2">
          {['all', 'pending', 'confirmed', 'completed', 'cancelled'].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold capitalize tracking-wider transition-all ${
                statusFilter === st
                  ? 'bg-[#D4AF37] text-[#120E0D] font-bold shadow'
                  : 'bg-[#120E0D] text-[#E8DCC4]/70 border border-[#3A2E2B] hover:text-[#FDFBF7]'
              }`}
            >
              {st}
            </button>
          ))}

          <button
            onClick={() => setModalOpen(true)}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-[#120E0D] font-bold text-xs uppercase tracking-wider hover:brightness-110 shadow-lg flex items-center gap-1.5 ml-auto sm:ml-2"
          >
            <Plus className="w-4 h-4" /> New Booking
          </button>
        </div>

      </div>

      {/* Reservations Table */}
      <div className="bg-[#1A1412] border border-[#2A201C] rounded-2xl overflow-hidden shadow-xl">
        
        {filtered.length === 0 ? (
          <div className="p-12 text-center text-xs text-[#E8DCC4]/50">
            No reservations found matching your search criteria.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#120E0D] text-[#C5A059] uppercase tracking-wider text-[10px] font-bold border-b border-[#2A201C]">
                <tr>
                  <th className="p-4">Ref / Date</th>
                  <th className="p-4">Time Slot</th>
                  <th className="p-4">Guest Information</th>
                  <th className="p-4">Party Size</th>
                  <th className="p-4">Table</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Special Notes</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2A201C]">
                {filtered.map((r) => {
                  const assignedTable = tables.find(t => t.id === r.table_id);
                  return (
                    <tr key={r.id} className="hover:bg-[#2A201C]/50 transition-colors">
                      <td className="p-4">
                        <span className="font-mono text-[11px] text-[#D4AF37] font-bold block">#{r.id.slice(-6).toUpperCase()}</span>
                        <span className="text-[#E8DCC4]/80 text-[11px]">{r.reservation_date}</span>
                      </td>

                      <td className="p-4 font-semibold text-[#FDFBF7]">
                        {r.start_time} - {r.end_time}
                      </td>

                      <td className="p-4">
                        <span className="font-bold text-[#FDFBF7] block text-sm">{r.full_name}</span>
                        <span className="text-[11px] text-[#E8DCC4]/60 block">{r.phone} • {r.email}</span>
                      </td>

                      <td className="p-4 font-semibold text-[#FDFBF7]">
                        {r.party_size} {r.party_size === 1 ? 'Guest' : 'Guests'}
                      </td>

                      <td className="p-4 font-medium text-[#D4AF37]">
                        {r.table_name || assignedTable?.table_name || 'Assigned Table'}
                      </td>

                      <td className="p-4">
                        <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          r.status === 'confirmed' ? 'bg-emerald-950 text-emerald-300 border border-emerald-800' :
                          r.status === 'pending' ? 'bg-amber-950 text-amber-300 border border-amber-800' :
                          r.status === 'completed' ? 'bg-blue-950 text-blue-300 border border-blue-800' :
                          'bg-rose-950 text-rose-300 border border-rose-800'
                        }`}>
                          {r.status}
                        </span>
                      </td>

                      <td className="p-4 text-[#E8DCC4]/70 italic truncate max-w-xs">
                        {r.special_requests || '—'}
                      </td>

                      <td className="p-4 text-right">
                        <select
                          value={r.status}
                          onChange={(e) => handleStatusUpdate(r.id, e.target.value as ReservationStatus)}
                          className="bg-[#120E0D] border border-[#3A2E2B] rounded-lg px-2.5 py-1 text-xs text-[#E8DCC4] focus:border-[#D4AF37] focus:outline-none cursor-pointer"
                        >
                          <option value="pending">Pending</option>
                          <option value="confirmed">Confirmed</option>
                          <option value="completed">Completed</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

      </div>

      {/* New Manual Booking Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="bg-[#1A1412] border border-[#3A2E2B] rounded-3xl max-w-lg w-full p-6 sm:p-8 relative shadow-2xl [color-scheme:dark]">
            
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-4 right-4 p-2 text-[#E8DCC4]/60 hover:text-[#FDFBF7] rounded-full"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-serif text-xl font-bold text-[#FDFBF7] mb-1">
              Add Walk-In / Manual Booking
            </h3>
            <p className="text-xs text-[#E8DCC4]/70 mb-6">
              Directly assign a table and enter guest reservation details.
            </p>

            <form onSubmit={handleCreateManualBooking} className="space-y-4">
              
              <div>
                <label className="block text-[10px] uppercase tracking-wider text-[#C5A059] font-bold mb-1">Guest Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Lord Harrington"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-[#120E0D] border border-[#3A2E2B] rounded-xl px-3.5 py-2.5 text-xs text-[#FDFBF7] focus:border-[#D4AF37] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-[#C5A059] font-bold mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    placeholder="+1 (555) 000-0000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-[#120E0D] border border-[#3A2E2B] rounded-xl px-3.5 py-2.5 text-xs text-[#FDFBF7] focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-[#C5A059] font-bold mb-1">Email Address</label>
                  <input
                    type="email"
                    placeholder="guest@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#120E0D] border border-[#3A2E2B] rounded-xl px-3.5 py-2.5 text-xs text-[#FDFBF7] focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-[#C5A059] font-bold mb-1">Party Size</label>
                  <select
                    value={partySize}
                    onChange={(e) => setPartySize(Number(e.target.value))}
                    className="w-full bg-[#120E0D] border border-[#3A2E2B] rounded-xl px-3 py-2.5 text-xs text-[#FDFBF7] focus:border-[#D4AF37] focus:outline-none"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 10, 12].map((sz) => (
                      <option key={sz} value={sz}>{sz} {sz === 1 ? 'Guest' : 'Guests'}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-[#C5A059] font-bold mb-1">Date *</label>
                  <input
                    type="date"
                    required
                    value={resDate}
                    onChange={(e) => setResDate(e.target.value)}
                    className="w-full bg-[#120E0D] border border-[#3A2E2B] rounded-xl px-2 py-2.5 text-xs text-[#FDFBF7] focus:border-[#D4AF37] focus:outline-none [color-scheme:dark]"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-[#C5A059] font-bold mb-1">Start Time *</label>
                  <input
                    type="time"
                    required
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    className="w-full bg-[#120E0D] border border-[#3A2E2B] rounded-xl px-2 py-2.5 text-xs text-[#FDFBF7] focus:border-[#D4AF37] focus:outline-none [color-scheme:dark]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-wider text-[#C5A059] font-bold mb-1">Assign Table</label>
                <select
                  value={tableId}
                  onChange={(e) => setTableId(e.target.value)}
                  className="w-full bg-[#120E0D] border border-[#3A2E2B] rounded-xl px-3 py-2.5 text-xs text-[#FDFBF7] focus:border-[#D4AF37] focus:outline-none"
                >
                  <option value="">Auto-Assign Best Suitable Table</option>
                  {tables.map((tbl) => (
                    <option key={tbl.id} value={tbl.id}>
                      {tbl.table_name} (Cap: {tbl.capacity} - {tbl.area})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-wider text-[#C5A059] font-bold mb-1">Special Notes</label>
                <textarea
                  rows={2}
                  placeholder="e.g. High chair needed, VIP guest..."
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  className="w-full bg-[#120E0D] border border-[#3A2E2B] rounded-xl px-3 py-2 text-xs text-[#FDFBF7] focus:border-[#D4AF37] focus:outline-none"
                />
              </div>

              <div className="pt-4 flex gap-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="flex-1 py-3 rounded-xl bg-[#2A201C] text-[#E8DCC4] text-xs font-semibold uppercase tracking-wider hover:bg-[#3A2E2B]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 py-3 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-[#120E0D] text-xs font-bold uppercase tracking-wider hover:brightness-110 shadow-lg"
                >
                  {isSubmitting ? 'Saving...' : 'Save Reservation'}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
};
