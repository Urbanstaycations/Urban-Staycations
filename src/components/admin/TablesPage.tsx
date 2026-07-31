import React, { useState } from 'react';
import { RestaurantTable } from '../../types';
import { dataService } from '../../lib/dataService';
import { Plus, Edit2, Grid3X3, Users, MapPin, CheckCircle, XCircle, X } from 'lucide-react';

interface TablesPageProps {
  tables: RestaurantTable[];
  onRefresh: () => void;
}

export const TablesPage: React.FC<TablesPageProps> = ({ tables, onRefresh }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTable, setEditingTable] = useState<RestaurantTable | null>(null);

  // Form state
  const [tableName, setTableName] = useState('');
  const [capacity, setCapacity] = useState(2);
  const [area, setArea] = useState('Main Dining Room');
  const [isActive, setIsActive] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleOpenAdd = () => {
    setEditingTable(null);
    setTableName('');
    setCapacity(2);
    setArea('Main Dining Room');
    setIsActive(true);
    setModalOpen(true);
  };

  const handleOpenEdit = (table: RestaurantTable) => {
    setEditingTable(table);
    setTableName(table.table_name);
    setCapacity(table.capacity);
    setArea(table.area || 'Main Dining Room');
    setIsActive(table.is_active);
    setModalOpen(true);
  };

  const handleSaveTable = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tableName.trim()) return;

    setIsSubmitting(true);
    try {
      if (editingTable) {
        await dataService.updateTable(editingTable.id, {
          table_name: tableName.trim(),
          capacity: Number(capacity),
          area: area.trim(),
          is_active: isActive
        });
      } else {
        await dataService.addTable({
          table_name: tableName.trim(),
          capacity: Number(capacity),
          area: area.trim(),
          is_active: isActive
        });
      }

      setModalOpen(false);
      onRefresh();
    } catch (err) {
      console.error('Error saving table:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleToggleActive = async (table: RestaurantTable) => {
    try {
      await dataService.updateTable(table.id, { is_active: !table.is_active });
      onRefresh();
    } catch (err) {
      console.error('Error toggling table active state:', err);
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* Top Action Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-[#1A1412] p-5 rounded-2xl border border-[#2A201C] shadow-xl">
        <div>
          <h3 className="font-serif text-lg font-bold text-[#FDFBF7]">Restaurant Tables & Floor Plan</h3>
          <p className="text-xs text-[#E8DCC4]/60">Manage seating capacity, dining areas, and active reservation status</p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-[#120E0D] font-bold text-xs uppercase tracking-wider hover:brightness-110 shadow-lg flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> Add New Table
        </button>
      </div>

      {/* Tables Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {tables.map((table) => (
          <div
            key={table.id}
            className={`bg-[#1A1412] border rounded-2xl p-5 shadow-xl flex flex-col justify-between transition-all ${
              table.is_active 
                ? 'border-[#2A201C] hover:border-[#D4AF37]/50' 
                : 'border-red-900/40 opacity-60 bg-[#120E0D]'
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                  table.is_active ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' : 'bg-red-950 text-red-400 border border-red-800'
                }`}>
                  {table.is_active ? 'Active for Booking' : 'Inactive'}
                </span>
                <span className="text-[10px] text-[#C5A059] font-medium flex items-center gap-1">
                  <MapPin className="w-3 h-3" /> {table.area}
                </span>
              </div>

              <h4 className="font-serif text-lg font-bold text-[#FDFBF7] mb-1">{table.table_name}</h4>
              <p className="text-xs text-[#E8DCC4]/70 flex items-center gap-1.5 mb-4">
                <Users className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Capacity: <strong className="text-[#FDFBF7]">{table.capacity} guests</strong></span>
              </p>
            </div>

            <div className="pt-4 border-t border-[#2A201C] flex items-center justify-between">
              <button
                onClick={() => handleToggleActive(table)}
                className={`text-[11px] font-semibold underline ${
                  table.is_active ? 'text-amber-400 hover:text-amber-300' : 'text-emerald-400 hover:text-emerald-300'
                }`}
              >
                {table.is_active ? 'Deactivate' : 'Activate'}
              </button>

              <button
                onClick={() => handleOpenEdit(table)}
                className="px-3 py-1.5 rounded-lg bg-[#2A201C] hover:bg-[#3A2E2B] text-[#D4AF37] text-xs font-semibold border border-[#3A2E2B] flex items-center gap-1.5 transition-colors"
              >
                <Edit2 className="w-3.5 h-3.5" /> Edit
              </button>
            </div>

          </div>
        ))}
      </div>

      {/* Add / Edit Table Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="bg-[#1A1412] border border-[#3A2E2B] rounded-3xl max-w-md w-full p-6 sm:p-8 relative shadow-2xl [color-scheme:dark]">
            
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-4 right-4 p-2 text-[#E8DCC4]/60 hover:text-[#FDFBF7] rounded-full"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-serif text-xl font-bold text-[#FDFBF7] mb-1">
              {editingTable ? 'Edit Restaurant Table' : 'Add New Table'}
            </h3>
            <p className="text-xs text-[#E8DCC4]/70 mb-6">
              Configure table capacity and dining area
            </p>

            <form onSubmit={handleSaveTable} className="space-y-4">
              
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#C5A059] font-bold mb-1.5">Table Name / Identifier *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Table 105 (Window Seat)"
                  value={tableName}
                  onChange={(e) => setTableName(e.target.value)}
                  className="w-full bg-[#120E0D] border border-[#3A2E2B] rounded-xl px-4 py-3 text-sm text-[#FDFBF7] focus:border-[#D4AF37] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#C5A059] font-bold mb-1.5">Seating Capacity (Guests) *</label>
                <input
                  type="number"
                  min={1}
                  max={24}
                  required
                  value={capacity}
                  onChange={(e) => setCapacity(Number(e.target.value))}
                  className="w-full bg-[#120E0D] border border-[#3A2E2B] rounded-xl px-4 py-3 text-sm text-[#FDFBF7] focus:border-[#D4AF37] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#C5A059] font-bold mb-1.5">Dining Area / Zone *</label>
                <select
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  className="w-full bg-[#120E0D] border border-[#3A2E2B] rounded-xl px-4 py-3 text-sm text-[#FDFBF7] focus:border-[#D4AF37] focus:outline-none"
                >
                  <option value="Main Dining Room">Main Dining Room</option>
                  <option value="Garden Terrace">Garden Terrace</option>
                  <option value="Chef’s Bar">Chef’s Bar</option>
                  <option value="Private Salon">Private Salon</option>
                  <option value="Private Lounge">Private Lounge</option>
                </select>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <input
                  type="checkbox"
                  id="tableActiveCheck"
                  checked={isActive}
                  onChange={(e) => setIsActive(e.target.checked)}
                  className="w-4 h-4 rounded border-[#3A2E2B] bg-[#120E0D] text-[#D4AF37] focus:ring-[#D4AF37]"
                />
                <label htmlFor="tableActiveCheck" className="text-xs text-[#FDFBF7] font-medium cursor-pointer">
                  Active for Public Reservations
                </label>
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
                  {isSubmitting ? 'Saving...' : 'Save Table'}
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
};
