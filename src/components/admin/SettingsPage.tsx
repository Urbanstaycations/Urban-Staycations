import React, { useState } from 'react';
import { RestaurantSettings } from '../../types';
import { dataService, getSupabaseSetupSQL } from '../../lib/dataService';
import { Settings, Save, CheckCircle2, Code2, Copy, Check, Database } from 'lucide-react';

interface SettingsPageProps {
  settings: RestaurantSettings;
  onRefresh: () => void;
}

export const SettingsPage: React.FC<SettingsPageProps> = ({ settings, onRefresh }) => {
  const [formData, setFormData] = useState<RestaurantSettings>(settings);
  const [isSaving, setIsSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState(false);
  const [sqlModalOpen, setSqlModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleChange = (field: keyof RestaurantSettings, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setSuccessMsg(false);

    try {
      await dataService.updateSettings(formData);
      setSuccessMsg(true);
      onRefresh();
      setTimeout(() => setSuccessMsg(false), 3000);
    } catch (e) {
      console.error('Error updating settings:', e);
    } finally {
      setIsSaving(false);
    }
  };

  const handleCopySql = () => {
    const sql = getSupabaseSetupSQL();
    navigator.clipboard.writeText(sql);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6 max-w-4xl animate-fadeIn">
      
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-[#1A1412] p-5 rounded-2xl border border-[#2A201C] shadow-xl">
        <div>
          <h3 className="font-serif text-lg font-bold text-[#FDFBF7]">Restaurant Brand & Reservation Parameters</h3>
          <p className="text-xs text-[#E8DCC4]/60">Configure public contact details, booking intervals, and table duration rules</p>
        </div>

        <button
          onClick={() => setSqlModalOpen(true)}
          className="px-4 py-2 rounded-xl bg-[#2A201C] border border-[#3A2E2B] text-[#D4AF37] text-xs font-semibold hover:bg-[#3A2E2B] flex items-center gap-1.5 transition-colors"
        >
          <Code2 className="w-4 h-4" /> Supabase SQL DDL Script
        </button>
      </div>

      {successMsg && (
        <div className="p-4 rounded-xl bg-emerald-950/80 border border-emerald-800 text-emerald-200 text-xs flex items-center gap-3">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <span>Restaurant settings saved and synchronized across public website and reservation engine!</span>
        </div>
      )}

      {/* Main Settings Form */}
      <form onSubmit={handleSave} className="bg-[#1A1412] border border-[#2A201C] rounded-2xl p-6 shadow-xl space-y-6">
        
        {/* Brand Information */}
        <div>
          <h4 className="font-serif text-base font-bold text-[#D4AF37] mb-4 pb-2 border-b border-[#2A201C]">
            Restaurant Public Profile
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] uppercase tracking-wider text-[#C5A059] font-bold mb-1">
                Restaurant Name *
              </label>
              <input
                type="text"
                required
                value={formData.restaurant_name}
                onChange={(e) => handleChange('restaurant_name', e.target.value)}
                className="w-full bg-[#120E0D] border border-[#3A2E2B] rounded-xl px-4 py-2.5 text-xs text-[#FDFBF7] focus:border-[#D4AF37] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-wider text-[#C5A059] font-bold mb-1">
                Reservations Email *
              </label>
              <input
                type="email"
                required
                value={formData.restaurant_email}
                onChange={(e) => handleChange('restaurant_email', e.target.value)}
                className="w-full bg-[#120E0D] border border-[#3A2E2B] rounded-xl px-4 py-2.5 text-xs text-[#FDFBF7] focus:border-[#D4AF37] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-wider text-[#C5A059] font-bold mb-1">
                Contact Phone *
              </label>
              <input
                type="text"
                required
                value={formData.restaurant_phone}
                onChange={(e) => handleChange('restaurant_phone', e.target.value)}
                className="w-full bg-[#120E0D] border border-[#3A2E2B] rounded-xl px-4 py-2.5 text-xs text-[#FDFBF7] focus:border-[#D4AF37] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-wider text-[#C5A059] font-bold mb-1">
                Physical Street Address *
              </label>
              <input
                type="text"
                required
                value={formData.restaurant_address}
                onChange={(e) => handleChange('restaurant_address', e.target.value)}
                className="w-full bg-[#120E0D] border border-[#3A2E2B] rounded-xl px-4 py-2.5 text-xs text-[#FDFBF7] focus:border-[#D4AF37] focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Engine Rules */}
        <div>
          <h4 className="font-serif text-base font-bold text-[#D4AF37] mb-4 pb-2 border-b border-[#2A201C]">
            Reservation Engine Parameters
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] uppercase tracking-wider text-[#C5A059] font-bold mb-1">
                Slot Interval (Minutes)
              </label>
              <select
                value={formData.slot_interval_minutes}
                onChange={(e) => handleChange('slot_interval_minutes', Number(e.target.value))}
                className="w-full bg-[#120E0D] border border-[#3A2E2B] rounded-xl px-3 py-2.5 text-xs text-[#FDFBF7] focus:border-[#D4AF37] focus:outline-none"
              >
                <option value={15}>15 Minutes</option>
                <option value={30}>30 Minutes</option>
                <option value={45}>45 Minutes</option>
                <option value={60}>60 Minutes</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-wider text-[#C5A059] font-bold mb-1">
                Booking Notice Requirement (Hours in Advance)
              </label>
              <select
                value={formData.booking_notice_hours}
                onChange={(e) => handleChange('booking_notice_hours', Number(e.target.value))}
                className="w-full bg-[#120E0D] border border-[#3A2E2B] rounded-xl px-3 py-2.5 text-xs text-[#FDFBF7] focus:border-[#D4AF37] focus:outline-none"
              >
                <option value={1}>1 Hour Notice</option>
                <option value={2}>2 Hours Notice</option>
                <option value={4}>4 Hours Notice</option>
                <option value={12}>12 Hours Notice</option>
                <option value={24}>24 Hours Notice</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-wider text-[#C5A059] font-bold mb-1">
                Default Seating Duration (Minutes)
              </label>
              <select
                value={formData.default_reservation_duration_minutes}
                onChange={(e) => handleChange('default_reservation_duration_minutes', Number(e.target.value))}
                className="w-full bg-[#120E0D] border border-[#3A2E2B] rounded-xl px-3 py-2.5 text-xs text-[#FDFBF7] focus:border-[#D4AF37] focus:outline-none"
              >
                <option value={60}>60 Minutes (1 Hour)</option>
                <option value={90}>90 Minutes (1.5 Hours)</option>
                <option value={120}>120 Minutes (2 Hours)</option>
                <option value={150}>150 Minutes (2.5 Hours)</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-wider text-[#C5A059] font-bold mb-1">
                Maximum Party Size for Online Booking
              </label>
              <input
                type="number"
                min={1}
                max={30}
                required
                value={formData.max_party_size}
                onChange={(e) => handleChange('max_party_size', Number(e.target.value))}
                className="w-full bg-[#120E0D] border border-[#3A2E2B] rounded-xl px-4 py-2.5 text-xs text-[#FDFBF7] focus:border-[#D4AF37] focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Submit */}
        <div className="pt-4 border-t border-[#2A201C] flex justify-end">
          <button
            type="submit"
            disabled={isSaving}
            className="px-8 py-3 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-[#120E0D] font-bold text-xs uppercase tracking-wider hover:brightness-110 shadow-lg flex items-center gap-2"
          >
            <Save className="w-4 h-4" /> {isSaving ? 'Saving...' : 'Save All Settings'}
          </button>
        </div>

      </form>

      {/* SQL Script Modal */}
      {sqlModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="bg-[#1A1412] border border-[#3A2E2B] rounded-3xl max-w-2xl w-full p-6 sm:p-8 relative shadow-2xl [color-scheme:dark]">
            
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-serif text-xl font-bold text-[#FDFBF7] flex items-center gap-2">
                <Database className="w-5 h-5 text-[#D4AF37]" /> Supabase Database DDL Migration
              </h3>
              <button
                onClick={() => setSqlModalOpen(false)}
                className="text-[#E8DCC4]/60 hover:text-[#FDFBF7]"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-[#E8DCC4]/70 mb-4">
              Copy this SQL script and execute it inside your <strong className="text-[#D4AF37]">Supabase SQL Editor</strong> to automatically create all required tables (`restaurant_tables`, `menu_items`, `reservations`, `business_hours`, `blocked_dates`, `restaurant_settings`, `admin_users`) and insert seed data.
            </p>

            <div className="bg-[#120E0D] border border-[#2A201C] rounded-xl p-4 font-mono text-[11px] text-[#E8DCC4]/90 max-h-72 overflow-y-auto mb-6">
              <pre>{getSupabaseSetupSQL()}</pre>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-[11px] text-[#C5A059]">Exact schema required by application</span>
              
              <button
                onClick={handleCopySql}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-[#120E0D] font-bold text-xs uppercase tracking-wider hover:brightness-110 shadow flex items-center gap-2"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copied ? 'Copied to Clipboard!' : 'Copy SQL Script'}
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
