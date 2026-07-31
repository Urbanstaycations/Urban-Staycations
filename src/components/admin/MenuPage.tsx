import React, { useState } from 'react';
import { MenuItem } from '../../types';
import { dataService } from '../../lib/dataService';
import { Plus, Edit2, Sparkles, Utensils, Star, Check, X, Image as ImageIcon } from 'lucide-react';

interface MenuPageProps {
  menuItems: MenuItem[];
  onRefresh: () => void;
}

export const MenuPage: React.FC<MenuPageProps> = ({ menuItems, onRefresh }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);

  // Form State
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState(30);
  const [category, setCategory] = useState('Starters');
  const [isFeatured, setIsFeatured] = useState(false);
  const [isActive, setIsActive] = useState(true);
  const [imageUrl, setImageUrl] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleOpenAdd = () => {
    setEditingItem(null);
    setName('');
    setDescription('');
    setPrice(30);
    setCategory('Starters');
    setIsFeatured(false);
    setIsActive(true);
    setImageUrl('');
    setModalOpen(true);
  };

  const handleOpenEdit = (item: MenuItem) => {
    setEditingItem(item);
    setName(item.name);
    setDescription(item.description);
    setPrice(item.price);
    setCategory(item.category);
    setIsFeatured(item.is_featured);
    setIsActive(item.is_active);
    setImageUrl(item.image_url || '');
    setModalOpen(true);
  };

  const handleSaveItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    setIsSubmitting(true);
    try {
      if (editingItem) {
        await dataService.updateMenuItem(editingItem.id, {
          name: name.trim(),
          description: description.trim(),
          price: Number(price),
          category: category.trim(),
          is_featured: isFeatured,
          is_active: isActive,
          image_url: imageUrl.trim() || undefined
        });
      } else {
        await dataService.addMenuItem({
          name: name.trim(),
          description: description.trim(),
          price: Number(price),
          category: category.trim(),
          is_featured: isFeatured,
          is_active: isActive,
          image_url: imageUrl.trim() || undefined
        });
      }

      setModalOpen(false);
      onRefresh();
    } catch (err) {
      console.error('Error saving menu item:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleToggleActive = async (item: MenuItem) => {
    try {
      await dataService.updateMenuItem(item.id, { is_active: !item.is_active });
      onRefresh();
    } catch (err) {
      console.error('Error toggling active state:', err);
    }
  };

  const handleToggleFeatured = async (item: MenuItem) => {
    try {
      await dataService.updateMenuItem(item.id, { is_featured: !item.is_featured });
      onRefresh();
    } catch (err) {
      console.error('Error toggling featured state:', err);
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-[#1A1412] p-5 rounded-2xl border border-[#2A201C] shadow-xl">
        <div>
          <h3 className="font-serif text-lg font-bold text-[#FDFBF7]">Gastronomic Menu Management</h3>
          <p className="text-xs text-[#E8DCC4]/60">Create, edit, feature, and activate dishes displayed on the public website</p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-[#120E0D] font-bold text-xs uppercase tracking-wider hover:brightness-110 shadow-lg flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> Add Menu Item
        </button>
      </div>

      {/* Menu Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {menuItems.map((item) => (
          <div
            key={item.id}
            className={`bg-[#1A1412] border rounded-2xl overflow-hidden shadow-xl flex flex-col justify-between transition-all ${
              item.is_active 
                ? 'border-[#2A201C] hover:border-[#D4AF37]/50' 
                : 'border-red-900/40 opacity-60 bg-[#120E0D]'
            }`}
          >
            {/* Top Image */}
            <div className="relative h-44 bg-[#120E0D]">
              <img
                src={item.image_url || 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800'}
                alt={item.name}
                className="w-full h-full object-cover filter brightness-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A1412] via-transparent to-transparent opacity-80" />

              <div className="absolute top-3 left-3 flex gap-2">
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                  item.is_active ? 'bg-emerald-950/90 text-emerald-400 border border-emerald-800' : 'bg-red-950/90 text-red-400 border border-red-800'
                }`}>
                  {item.is_active ? 'Public' : 'Inactive'}
                </span>

                {item.is_featured && (
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#120E0D]/90 text-[#D4AF37] border border-[#D4AF37]/40 flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-[#D4AF37]" /> Featured
                  </span>
                )}
              </div>

              <div className="absolute bottom-3 right-3 bg-[#D4AF37] text-[#120E0D] px-3 py-0.5 rounded-full font-serif font-bold text-sm">
                ${item.price}
              </div>
            </div>

            {/* Item Details */}
            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#C5A059] block mb-1">
                  {item.category}
                </span>
                <h4 className="font-serif text-lg font-bold text-[#FDFBF7] mb-1">{item.name}</h4>
                <p className="text-xs text-[#E8DCC4]/70 font-light leading-relaxed line-clamp-3 mb-4">
                  {item.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[#2A201C] flex items-center justify-between text-xs">
                <button
                  onClick={() => handleToggleFeatured(item)}
                  className={`text-[11px] font-semibold flex items-center gap-1 ${
                    item.is_featured ? 'text-[#D4AF37]' : 'text-[#E8DCC4]/50 hover:text-[#D4AF37]'
                  }`}
                >
                  <Star className={`w-3.5 h-3.5 ${item.is_featured ? 'fill-current text-[#D4AF37]' : ''}`} />
                  {item.is_featured ? 'Featured' : 'Mark Featured'}
                </button>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleToggleActive(item)}
                    className={`text-[11px] font-semibold underline ${
                      item.is_active ? 'text-amber-400' : 'text-emerald-400'
                    }`}
                  >
                    {item.is_active ? 'Disable' : 'Enable'}
                  </button>

                  <button
                    onClick={() => handleOpenEdit(item)}
                    className="px-2.5 py-1 rounded-lg bg-[#2A201C] hover:bg-[#3A2E2B] text-[#D4AF37] font-semibold border border-[#3A2E2B] flex items-center gap-1"
                  >
                    <Edit2 className="w-3 h-3" /> Edit
                  </button>
                </div>
              </div>

            </div>

          </div>
        ))}
      </div>

      {/* Add / Edit Modal */}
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
              {editingItem ? 'Edit Menu Item' : 'Add New Menu Item'}
            </h3>
            <p className="text-xs text-[#E8DCC4]/70 mb-6">
              Configure dish information, pricing, category, and public visibility
            </p>

            <form onSubmit={handleSaveItem} className="space-y-4">
              
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#C5A059] font-bold mb-1">Dish Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Pan-Seared Hokkaido Scallops"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#120E0D] border border-[#3A2E2B] rounded-xl px-4 py-2.5 text-xs text-[#FDFBF7] focus:border-[#D4AF37] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#C5A059] font-bold mb-1">Price ($) *</label>
                  <input
                    type="number"
                    min={1}
                    step="0.01"
                    required
                    value={price}
                    onChange={(e) => setPrice(Number(e.target.value))}
                    className="w-full bg-[#120E0D] border border-[#3A2E2B] rounded-xl px-4 py-2.5 text-xs text-[#FDFBF7] focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#C5A059] font-bold mb-1">Category *</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-[#120E0D] border border-[#3A2E2B] rounded-xl px-3 py-2.5 text-xs text-[#FDFBF7] focus:border-[#D4AF37] focus:outline-none"
                  >
                    <option value="Starters">Starters</option>
                    <option value="Main Courses">Main Courses</option>
                    <option value="Desserts">Desserts</option>
                    <option value="Signature Drinks">Signature Drinks</option>
                    <option value="Chef's Tasting">Chef's Tasting</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#C5A059] font-bold mb-1">Description *</label>
                <textarea
                  rows={3}
                  required
                  placeholder="Ingredients, preparations, tasting notes..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-[#120E0D] border border-[#3A2E2B] rounded-xl px-4 py-2.5 text-xs text-[#FDFBF7] focus:border-[#D4AF37] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#C5A059] font-bold mb-1">Image URL (Unsplash or direct image link)</label>
                <input
                  type="url"
                  placeholder="https://images.unsplash.com/..."
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  className="w-full bg-[#120E0D] border border-[#3A2E2B] rounded-xl px-4 py-2.5 text-xs text-[#FDFBF7] focus:border-[#D4AF37] focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-6 pt-2">
                <label className="flex items-center gap-2 text-xs text-[#FDFBF7] font-medium cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isFeatured}
                    onChange={(e) => setIsFeatured(e.target.checked)}
                    className="w-4 h-4 rounded border-[#3A2E2B] bg-[#120E0D] text-[#D4AF37]"
                  />
                  Feature on Public Website
                </label>

                <label className="flex items-center gap-2 text-xs text-[#FDFBF7] font-medium cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isActive}
                    onChange={(e) => setIsActive(e.target.checked)}
                    className="w-4 h-4 rounded border-[#3A2E2B] bg-[#120E0D] text-[#D4AF37]"
                  />
                  Active (Visible to Guests)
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
                  {isSubmitting ? 'Saving...' : 'Save Dish'}
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
};
