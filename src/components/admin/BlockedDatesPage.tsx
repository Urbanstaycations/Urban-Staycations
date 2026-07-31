import React, { useState } from 'react';
import { BlockedDate } from '../../types';
import { dataService } from '../../lib/dataService';
import { CalendarX, Plus, Trash2, Calendar, AlertTriangle } from 'lucide-react';

interface BlockedDatesPageProps {
  blockedDates: BlockedDate[];
  onRefresh: () => void;
}

export const BlockedDatesPage: React.FC<BlockedDatesPageProps> = ({ blockedDates, onRefresh }) => {
  const [dateStr, setDateStr] = useState('');
  const [reason, setReason] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleAddBlocked = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!dateStr) return;

    setIsSubmitting(true);
    try {
      await dataService.addBlockedDate(dateStr, reason.trim() || 'Private Event / Restaurant Closed');
      setDateStr('');
      setReason('');
      onRefresh();
    } catch (e) {
      console.error('Error adding blocked date:', e);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRemoveBlocked = async (id: string) => {
    try {
      await dataService.removeBlockedDate(id);
      onRefresh();
    } catch (e) {
      console.error('Error removing blocked date:', e);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl animate-fadeIn">
      
      {/* Add Blocked Date Box */}
      <div className="bg-[#1A1412] border border-[#2A201C] rounded-2xl p-6 shadow-xl space-y-4">
        <div>
          <h3 className="font-serif text-lg font-bold text-[#FDFBF7] flex items-center gap-2">
            <CalendarX className="w-5 h-5 text-[#D4AF37]" /> Block Specific Date / Private Closure
          </h3>
          <p className="text-xs text-[#E8DCC4]/60">
            Blocked dates prevent public reservations across all dining tables for private events, holidays, or maintenance.
          </p>
        </div>

        <form onSubmit={handleAddBlocked} className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end pt-2">
          
          <div>
            <label className="block text-[10px] uppercase tracking-wider text-[#C5A059] font-bold mb-1">Select Date *</label>
            <input
              type="date"
              required
              value={dateStr}
              min={new Date().toISOString().split('T')[0]}
              onChange={(e) => setDateStr(e.target.value)}
              className="w-full bg-[#120E0D] border border-[#3A2E2B] rounded-xl px-3 py-2 text-xs text-[#FDFBF7] focus:border-[#D4AF37] focus:outline-none [color-scheme:dark]"
            />
          </div>

          <div>
            <label className="block text-[10px] uppercase tracking-wider text-[#C5A059] font-bold mb-1">Reason / Event Description</label>
            <input
              type="text"
              placeholder="e.g. Private Executive Takeover"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full bg-[#120E0D] border border-[#3A2E2B] rounded-xl px-3 py-2 text-xs text-[#FDFBF7] focus:border-[#D4AF37] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting || !dateStr}
            className="py-2.5 px-5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-[#120E0D] font-bold text-xs uppercase tracking-wider hover:brightness-110 shadow flex items-center justify-center gap-1.5 disabled:opacity-50"
          >
            <Plus className="w-4 h-4" /> Block Date
          </button>

        </form>
      </div>

      {/* Currently Blocked Dates List */}
      <div className="bg-[#1A1412] border border-[#2A201C] rounded-2xl p-6 shadow-xl space-y-4">
        <h4 className="font-serif text-base font-bold text-[#FDFBF7]">Active Blocked Dates</h4>

        {blockedDates.length === 0 ? (
          <div className="p-8 text-center text-xs text-[#E8DCC4]/50 border border-dashed border-[#2A201C] rounded-xl">
            No blocked dates scheduled. All open business hours are available for online booking.
          </div>
        ) : (
          <div className="divide-y divide-[#2A201C]">
            {blockedDates.map((b) => (
              <div key={b.id} className="py-3.5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-950/60 border border-amber-800/60 flex items-center justify-center text-amber-400">
                    <AlertTriangle className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-mono text-sm font-bold text-[#FDFBF7] block">{b.blocked_date}</span>
                    <span className="text-xs text-[#E8DCC4]/70">{b.reason || 'Closed / Private Event'}</span>
                  </div>
                </div>

                <button
                  onClick={() => handleRemoveBlocked(b.id)}
                  className="p-2 text-red-400 hover:bg-red-950/40 rounded-lg transition-colors flex items-center gap-1 text-xs font-semibold"
                  title="Unblock Date"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Unblock</span>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
};
