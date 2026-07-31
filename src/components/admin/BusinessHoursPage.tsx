import React, { useState } from 'react';
import { BusinessHours } from '../../types';
import { dataService } from '../../lib/dataService';
import { Clock, Save, CheckCircle2, AlertCircle } from 'lucide-react';

interface BusinessHoursPageProps {
  businessHours: BusinessHours[];
  onRefresh: () => void;
}

const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export const BusinessHoursPage: React.FC<BusinessHoursPageProps> = ({ businessHours, onRefresh }) => {
  const [hoursState, setHoursState] = useState<BusinessHours[]>(businessHours);
  const [isSaving, setIsSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState(false);

  const handleToggleOpen = (weekday: number) => {
    setHoursState(prev => prev.map(bh => {
      if (bh.weekday === weekday) {
        return { ...bh, is_open: !bh.is_open };
      }
      return bh;
    }));
  };

  const handleTimeChange = (weekday: number, field: 'start_time' | 'end_time', value: string) => {
    setHoursState(prev => prev.map(bh => {
      if (bh.weekday === weekday) {
        return { ...bh, [field]: value };
      }
      return bh;
    }));
  };

  const handleSaveAll = async () => {
    setIsSaving(true);
    setSuccessMsg(false);
    try {
      await dataService.updateBusinessHours(hoursState);
      setSuccessMsg(true);
      onRefresh();
      setTimeout(() => setSuccessMsg(false), 3000);
    } catch (e) {
      console.error('Error saving business hours:', e);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl animate-fadeIn">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-[#1A1412] p-5 rounded-2xl border border-[#2A201C] shadow-xl">
        <div>
          <h3 className="font-serif text-lg font-bold text-[#FDFBF7]">Weekly Dining Operating Hours</h3>
          <p className="text-xs text-[#E8DCC4]/60">Configure open days, opening time, and kitchen closing time per day of week</p>
        </div>

        <button
          onClick={handleSaveAll}
          disabled={isSaving}
          className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-[#120E0D] font-bold text-xs uppercase tracking-wider hover:brightness-110 shadow-lg flex items-center gap-2"
        >
          <Save className="w-4 h-4" /> {isSaving ? 'Saving...' : 'Save Weekly Schedule'}
        </button>
      </div>

      {successMsg && (
        <div className="p-4 rounded-xl bg-emerald-950/80 border border-emerald-800 text-emerald-200 text-xs flex items-center gap-3">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <span>Weekly business hours successfully updated and synchronized!</span>
        </div>
      )}

      {/* Schedule Table */}
      <div className="bg-[#1A1412] border border-[#2A201C] rounded-2xl overflow-hidden shadow-xl p-6 space-y-4">
        
        <div className="divide-y divide-[#2A201C]">
          {hoursState.map((bh) => (
            <div key={bh.weekday} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              
              <div className="w-40 flex items-center gap-3">
                <input
                  type="checkbox"
                  id={`day-open-${bh.weekday}`}
                  checked={bh.is_open}
                  onChange={() => handleToggleOpen(bh.weekday)}
                  className="w-4 h-4 rounded border-[#3A2E2B] bg-[#120E0D] text-[#D4AF37] focus:ring-[#D4AF37]"
                />
                <label htmlFor={`day-open-${bh.weekday}`} className="font-serif font-bold text-base text-[#FDFBF7] cursor-pointer">
                  {WEEKDAYS[bh.weekday]}
                </label>
              </div>

              {bh.is_open ? (
                <div className="flex items-center gap-3 text-xs">
                  <div className="space-y-1">
                    <label className="block text-[10px] text-[#C5A059] font-bold uppercase tracking-wider">Opening Time</label>
                    <input
                      type="time"
                      value={bh.start_time}
                      onChange={(e) => handleTimeChange(bh.weekday, 'start_time', e.target.value)}
                      className="bg-[#120E0D] border border-[#3A2E2B] rounded-xl px-3 py-2 text-xs text-[#FDFBF7] focus:border-[#D4AF37] focus:outline-none [color-scheme:dark]"
                    />
                  </div>

                  <span className="text-[#E8DCC4]/50 self-end mb-2">to</span>

                  <div className="space-y-1">
                    <label className="block text-[10px] text-[#C5A059] font-bold uppercase tracking-wider">Kitchen Close Time</label>
                    <input
                      type="time"
                      value={bh.end_time}
                      onChange={(e) => handleTimeChange(bh.weekday, 'end_time', e.target.value)}
                      className="bg-[#120E0D] border border-[#3A2E2B] rounded-xl px-3 py-2 text-xs text-[#FDFBF7] focus:border-[#D4AF37] focus:outline-none [color-scheme:dark]"
                    />
                  </div>
                </div>
              ) : (
                <span className="text-xs font-semibold text-rose-400 bg-rose-950/60 px-3 py-1 rounded-full border border-rose-800/60">
                  Closed on {WEEKDAYS[bh.weekday]}s
                </span>
              )}

            </div>
          ))}
        </div>

      </div>

    </div>
  );
};
