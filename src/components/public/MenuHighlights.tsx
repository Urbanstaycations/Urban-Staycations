import React, { useState } from 'react';
import { MenuItem } from '../../types';
import { Sparkles, Utensils, Star, Flame } from 'lucide-react';

interface MenuHighlightsProps {
  menuItems: MenuItem[];
}

export const MenuHighlights: React.FC<MenuHighlightsProps> = ({ menuItems }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  // Filter active menu items
  const activeItems = menuItems.filter(item => item.is_active);

  // Categories
  const categories = ['All', ...Array.from(new Set(activeItems.map(item => item.category)))];

  const filteredItems = selectedCategory === 'All'
    ? activeItems
    : activeItems.filter(item => item.category === selectedCategory);

  return (
    <section id="menu" className="py-24 bg-[#16110F] relative border-t border-[#2A201C]">
      
      {/* Decorative Glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#2A201C] border border-[#3A2E2B] text-[#D4AF37] text-xs font-semibold uppercase tracking-widest mb-4">
            <Utensils className="w-3.5 h-3.5" /> Culinary Craftsmanship
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#FDFBF7] mb-4">
            Signature Menu Highlights
          </h2>
          <p className="text-sm sm:text-base text-[#E8DCC4]/80 font-light">
            Every dish is a canvas of organic heirloom harvests, sustainably sourced seafood, and rare prime cuts crafted by our culinary artisans.
          </p>

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mt-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-medium tracking-wider uppercase transition-all ${
                  selectedCategory === cat
                    ? 'bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-[#120E0D] font-bold shadow-lg shadow-[#D4AF37]/20 scale-105'
                    : 'bg-[#1A1412] text-[#E8DCC4]/80 hover:text-[#D4AF37] border border-[#2A201C] hover:border-[#D4AF37]/40'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div 
              key={item.id}
              className="bg-[#1A1412] border border-[#2A201C] hover:border-[#D4AF37]/50 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-[#D4AF37]/10 transition-all duration-300 group flex flex-col"
            >
              {/* Dish Image */}
              <div className="relative h-56 overflow-hidden bg-[#120E0D]">
                <img 
                  src={item.image_url || 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800'} 
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 filter brightness-90 group-hover:brightness-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1412] via-transparent to-transparent opacity-80" />
                
                {/* Featured Badge */}
                {item.is_featured && (
                  <div className="absolute top-3 left-3 bg-[#120E0D]/80 backdrop-blur-md border border-[#D4AF37]/40 px-3 py-1 rounded-full flex items-center gap-1 text-[10px] font-bold text-[#D4AF37] uppercase tracking-wider">
                    <Sparkles className="w-3 h-3 text-[#D4AF37]" /> Chef's Selection
                  </div>
                )}

                {/* Price Tag */}
                <div className="absolute bottom-3 right-3 bg-[#D4AF37] text-[#120E0D] px-3 py-1 rounded-full font-serif font-bold text-base shadow-lg">
                  ${item.price}
                </div>
              </div>

              {/* Item Details */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-bold text-[#C5A059] uppercase tracking-widest">
                      {item.category}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-bold text-[#FDFBF7] group-hover:text-[#D4AF37] transition-colors mb-2">
                    {item.name}
                  </h3>
                  <p className="text-xs text-[#E8DCC4]/70 font-light leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#2A201C] flex items-center justify-between text-[11px] text-[#C5A059]">
                  <span className="flex items-center gap-1">
                    <Star className="w-3 h-3 fill-current text-[#D4AF37]" /> Artisanal Pairing
                  </span>
                  <span className="text-[#E8DCC4]/50">Handcrafted Daily</span>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="mt-16 bg-gradient-to-r from-[#2A201C] via-[#1A1412] to-[#2A201C] border border-[#3A2E2B] rounded-2xl p-8 text-center max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="text-left">
            <h4 className="font-serif text-lg font-bold text-[#FDFBF7] mb-1">
              Have Specific Dietary Requirements or Wine Pairing Preferences?
            </h4>
            <p className="text-xs text-[#E8DCC4]/70 font-light">
              Our Sommelier and Culinary Team customize tasting menus for vegan, gluten-free, or specific allergies.
            </p>
          </div>
          <a 
            href="#reserve" 
            className="shrink-0 px-6 py-3 rounded-full bg-[#D4AF37] text-[#120E0D] font-bold text-xs uppercase tracking-wider hover:brightness-110 transition-all"
          >
            Inquire in Reservation
          </a>
        </div>

      </div>
    </section>
  );
};
