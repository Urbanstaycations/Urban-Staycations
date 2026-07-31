import React, { useState } from 'react';
import { Calendar, Users, Clock, Sparkles, ChevronRight, Award, Star } from 'lucide-react';
import { RestaurantSettings } from '../../types';

interface HeroProps {
  settings: RestaurantSettings;
  onQuickSearch: (partySize: number, date: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ settings, onQuickSearch }) => {
  const [partySize, setPartySize] = useState(2);
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split('T')[0]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onQuickSearch(partySize, selectedDate);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-[#120E0D]">
      
      {/* Background Image with Cinematic Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=2000" 
          alt="Aurelia Luxury Restaurant Interior"
          className="w-full h-full object-cover object-center scale-105 filter brightness-75 contrast-110 animate-pulse-slow"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#120E0D] via-[#120E0D]/75 to-[#120E0D]/40" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,#120E0D_90%)]" />
      </div>

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-10">
        
        {/* Prestige Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1A1412]/80 border border-[#D4AF37]/30 backdrop-blur-md mb-8 shadow-xl animate-fadeIn">
          <Sparkles className="w-4 h-4 text-[#D4AF37]" />
          <span className="text-xs uppercase tracking-[0.25em] text-[#E8DCC4] font-medium">
            Michelin-Inspired Gastronomy & Cocktail Lounge
          </span>
          <div className="flex items-center gap-0.5 text-[#D4AF37] ml-1">
            <Star className="w-3 h-3 fill-current" />
            <Star className="w-3 h-3 fill-current" />
            <Star className="w-3 h-3 fill-current" />
          </div>
        </div>

        {/* Main Headline */}
        <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-[#FDFBF7] leading-tight mb-6">
          A Symphony of <span className="italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] via-[#FDFBF7] to-[#C5A059]">Culinary Artistry</span> & Luxury
        </h1>

        <p className="max-w-2xl mx-auto text-base sm:text-lg text-[#E8DCC4]/90 font-light leading-relaxed mb-10">
          Step into an atmosphere where seasonal ingredients, artisanal wine pairings, and bespoke hospitality converge to create indelible dining memories.
        </p>

        {/* Quick Availability Bar */}
        <div className="max-w-3xl mx-auto bg-[#1A1412]/90 border border-[#3A2E2B] p-4 sm:p-6 rounded-2xl shadow-2xl backdrop-blur-md mb-12">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
            
            {/* Party Size Selector */}
            <div className="text-left bg-[#120E0D] border border-[#3A2E2B] rounded-xl p-3 focus-within:border-[#D4AF37] transition-colors">
              <label className="block text-[10px] uppercase tracking-wider text-[#C5A059] font-semibold mb-1 flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5" /> Party Size
              </label>
              <select
                value={partySize}
                onChange={(e) => setPartySize(Number(e.target.value))}
                className="w-full bg-transparent text-[#FDFBF7] text-sm font-medium focus:outline-none cursor-pointer"
              >
                {Array.from({ length: settings.max_party_size || 10 }, (_, i) => i + 1).map((size) => (
                  <option key={size} value={size} className="bg-[#120E0D] text-[#FDFBF7]">
                    {size} {size === 1 ? 'Guest' : 'Guests'}
                  </option>
                ))}
              </select>
            </div>

            {/* Date Selector */}
            <div className="text-left bg-[#120E0D] border border-[#3A2E2B] rounded-xl p-3 focus-within:border-[#D4AF37] transition-colors">
              <label className="block text-[10px] uppercase tracking-wider text-[#C5A059] font-semibold mb-1 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" /> Date
              </label>
              <input
                type="date"
                value={selectedDate}
                min={new Date().toISOString().split('T')[0]}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full bg-transparent text-[#FDFBF7] text-sm font-medium focus:outline-none cursor-pointer [color-scheme:dark]"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full h-full min-h-[52px] rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#C5A059] to-[#997528] text-[#120E0D] font-bold text-xs uppercase tracking-widest hover:brightness-110 shadow-lg shadow-[#D4AF37]/20 transition-all flex items-center justify-center gap-2 group"
            >
              <span>Find Table</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

          </form>
        </div>

        {/* Feature Highlights */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center max-w-4xl mx-auto pt-4 border-t border-[#3A2E2B]/50">
          <div className="p-2">
            <span className="block font-serif text-xl font-bold text-[#D4AF37]">Chef's Table</span>
            <span className="text-xs text-[#E8DCC4]/70">Exquisite Tasting Menu</span>
          </div>
          <div className="p-2">
            <span className="block font-serif text-xl font-bold text-[#D4AF37]">500+ Wines</span>
            <span className="text-xs text-[#E8DCC4]/70">Curated Cellar Reserve</span>
          </div>
          <div className="p-2">
            <span className="block font-serif text-xl font-bold text-[#D4AF37]">Private Salon</span>
            <span className="text-xs text-[#E8DCC4]/70">Bespoke Celebrations</span>
          </div>
          <div className="p-2">
            <span className="block font-serif text-xl font-bold text-[#D4AF37]">Seasonal</span>
            <span className="text-xs text-[#E8DCC4]/70">Local Artisanal Produce</span>
          </div>
        </div>

      </div>

    </section>
  );
};
