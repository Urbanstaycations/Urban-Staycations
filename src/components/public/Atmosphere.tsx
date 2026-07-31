import React from 'react';
import { Wine, Sparkles, HeartHandshake, ShieldCheck, Star, Compass } from 'lucide-react';

export const Atmosphere: React.FC = () => {
  return (
    <section id="atmosphere" className="py-24 bg-[#120E0D] relative overflow-hidden">
      
      {/* Glow Effects */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Grid Layout: Text Story + Imagery */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          
          {/* Story Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#1A1412] border border-[#3A2E2B] text-[#D4AF37] text-xs font-semibold uppercase tracking-widest">
              <Compass className="w-3.5 h-3.5" /> Our Culinary Heritage
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#FDFBF7] leading-tight">
              An Unforgettable <span className="italic font-normal text-[#D4AF37]">Ambiance & Craft</span>
            </h2>

            <p className="text-sm sm:text-base text-[#E8DCC4]/80 font-light leading-relaxed">
              Founded on the belief that dining should engage every sense, Aurelia fuses classic European techniques with contemporary innovation. Our interior embraces warm mahogany, hand-blown amber glass, and intimate lighting tailored to evoke understated opulence.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              <div className="bg-[#1A1412] p-5 rounded-xl border border-[#2A201C]">
                <div className="w-8 h-8 rounded-lg bg-[#2A201C] flex items-center justify-center text-[#D4AF37] mb-3">
                  <Wine className="w-4 h-4" />
                </div>
                <h4 className="font-serif font-bold text-[#FDFBF7] text-base mb-1">Sommelier Cellar</h4>
                <p className="text-xs text-[#E8DCC4]/70 font-light">
                  Over 500 rare vintages sourced directly from legendary estates across Bordeaux, Tuscany, and Napa.
                </p>
              </div>

              <div className="bg-[#1A1412] p-5 rounded-xl border border-[#2A201C]">
                <div className="w-8 h-8 rounded-lg bg-[#2A201C] flex items-center justify-center text-[#D4AF37] mb-3">
                  <HeartHandshake className="w-4 h-4" />
                </div>
                <h4 className="font-serif font-bold text-[#FDFBF7] text-base mb-1">Bespoke Hospitality</h4>
                <p className="text-xs text-[#E8DCC4]/70 font-light">
                  Attentive, personalized service dedicated to fulfilling every nuance of your celebration.
                </p>
              </div>
            </div>

            <div className="pt-2">
              <blockquote className="border-l-2 border-[#D4AF37] pl-4 italic text-sm text-[#E8DCC4]/90 font-serif">
                "We don't merely serve meals; we compose memorable evenings where every detail radiates passion and precision."
              </blockquote>
              <span className="block mt-2 text-xs text-[#C5A059] uppercase tracking-widest font-semibold">
                — Chef de Cuisine Julian Vance
              </span>
            </div>

          </div>

          {/* Visual Collage Column */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            
            <div className="space-y-4">
              <div className="relative rounded-2xl overflow-hidden h-64 border border-[#3A2E2B] shadow-2xl group">
                <img 
                  src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800" 
                  alt="Aurelia Dining Salon Interior"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#120E0D] via-transparent to-transparent opacity-60" />
                <span className="absolute bottom-3 left-3 text-xs font-medium text-[#FDFBF7] backdrop-blur-md bg-[#120E0D]/60 px-3 py-1 rounded-full border border-white/10">
                  Main Salon
                </span>
              </div>

              <div className="relative rounded-2xl overflow-hidden h-48 border border-[#3A2E2B] shadow-2xl group">
                <img 
                  src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&q=80&w=800" 
                  alt="Chef Plating Fine Dish"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#120E0D] via-transparent to-transparent opacity-60" />
                <span className="absolute bottom-3 left-3 text-xs font-medium text-[#FDFBF7] backdrop-blur-md bg-[#120E0D]/60 px-3 py-1 rounded-full border border-white/10">
                  Culinary Atelier
                </span>
              </div>
            </div>

            <div className="space-y-4 pt-8">
              <div className="relative rounded-2xl overflow-hidden h-48 border border-[#3A2E2B] shadow-2xl group">
                <img 
                  src="https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&q=80&w=800" 
                  alt="Aurelia Wine Collection"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#120E0D] via-transparent to-transparent opacity-60" />
                <span className="absolute bottom-3 left-3 text-xs font-medium text-[#FDFBF7] backdrop-blur-md bg-[#120E0D]/60 px-3 py-1 rounded-full border border-white/10">
                  Private Cellar
                </span>
              </div>

              <div className="relative rounded-2xl overflow-hidden h-64 border border-[#3A2E2B] shadow-2xl group">
                <img 
                  src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=800" 
                  alt="Guests Dining at Aurelia"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#120E0D] via-transparent to-transparent opacity-60" />
                <span className="absolute bottom-3 left-3 text-xs font-medium text-[#FDFBF7] backdrop-blur-md bg-[#120E0D]/60 px-3 py-1 rounded-full border border-white/10">
                  Garden Terrace
                </span>
              </div>
            </div>

          </div>

        </div>

        {/* Guest Reviews Banner */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12 border-t border-[#2A201C]">
          <div className="bg-[#1A1412] p-6 rounded-2xl border border-[#2A201C] space-y-3">
            <div className="flex items-center gap-1 text-[#D4AF37]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <p className="text-xs text-[#E8DCC4]/90 italic leading-relaxed">
              "The Wagyu Tartare and duck breast were absolute masterpieces. Unrivaled service in the city."
            </p>
            <span className="block text-[11px] text-[#C5A059] font-medium">— Food & Wine Magazine</span>
          </div>

          <div className="bg-[#1A1412] p-6 rounded-2xl border border-[#2A201C] space-y-3">
            <div className="flex items-center gap-1 text-[#D4AF37]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <p className="text-xs text-[#E8DCC4]/90 italic leading-relaxed">
              "Celebrated our 10th anniversary in the Gold Booth. The sommelier wine pairings were unforgettable."
            </p>
            <span className="block text-[11px] text-[#C5A059] font-medium">— Lady Eleanor & James H.</span>
          </div>

          <div className="bg-[#1A1412] p-6 rounded-2xl border border-[#2A201C] space-y-3">
            <div className="flex items-center gap-1 text-[#D4AF37]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <p className="text-xs text-[#E8DCC4]/90 italic leading-relaxed">
              "Top 3 fine dining experiences globally. Seamless online reservation and flawless table assigned."
            </p>
            <span className="block text-[11px] text-[#C5A059] font-medium">— Michelin Guide Guest Review</span>
          </div>
        </div>

      </div>
    </section>
  );
};
