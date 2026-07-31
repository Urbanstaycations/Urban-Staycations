import React, { useState, useEffect } from 'react';
import { UtensilsCrossed, Calendar, Clock, MapPin, Shield, Menu, X, Phone } from 'lucide-react';
import { RestaurantSettings } from '../../types';

interface NavbarProps {
  settings: RestaurantSettings;
  onBookClick: () => void;
  onAdminClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ settings, onBookClick, onAdminClick }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-[#120E0D]/95 backdrop-blur-md border-b border-[#3A2E2B] py-3 shadow-2xl' 
          : 'bg-gradient-to-b from-[#120E0D]/90 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Brand Logo */}
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
            className="flex items-center gap-3 group text-left"
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#D4AF37] via-[#B8860B] to-[#8B6508] p-0.5 shadow-lg shadow-[#D4AF37]/20 group-hover:scale-105 transition-transform duration-300">
              <div className="w-full h-full bg-[#1A1412] rounded-full flex items-center justify-center">
                <UtensilsCrossed className="w-5 h-5 text-[#D4AF37]" />
              </div>
            </div>
            <div>
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-[#FDFBF7] via-[#E8DCC4] to-[#D4AF37] uppercase">
                {settings.restaurant_name || 'Aurelia'}
              </span>
              <span className="block text-[10px] tracking-[0.2em] text-[#C5A059] uppercase font-medium">
                Fine Dining & Lounge
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wider text-[#E8DCC4]">
            <button 
              onClick={() => scrollToSection('menu')} 
              className="hover:text-[#D4AF37] transition-colors py-1 relative group"
            >
              Menu Highlights
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#D4AF37] group-hover:w-full transition-all duration-300"></span>
            </button>
            <button 
              onClick={() => scrollToSection('atmosphere')} 
              className="hover:text-[#D4AF37] transition-colors py-1 relative group"
            >
              Atmosphere
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#D4AF37] group-hover:w-full transition-all duration-300"></span>
            </button>
            <button 
              onClick={() => scrollToSection('reserve')} 
              className="hover:text-[#D4AF37] transition-colors py-1 relative group"
            >
              Reservations
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#D4AF37] group-hover:w-full transition-all duration-300"></span>
            </button>
            <a 
              href={`tel:${settings.restaurant_phone}`}
              className="flex items-center gap-1.5 text-xs text-[#C5A059] hover:text-[#D4AF37] transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{settings.restaurant_phone}</span>
            </a>
          </nav>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={onAdminClick}
              className="p-2 text-[#C5A059] hover:text-[#FDFBF7] hover:bg-[#2A201C] rounded-lg transition-colors border border-transparent hover:border-[#3A2E2B]"
              title="Admin Portal"
            >
              <Shield className="w-4 h-4" />
            </button>
            <button
              onClick={onBookClick}
              className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#C5A059] to-[#997528] text-[#120E0D] font-semibold text-xs uppercase tracking-widest hover:brightness-110 shadow-lg shadow-[#D4AF37]/20 transition-all active:scale-95 flex items-center gap-2"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Reserve Table</span>
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={onBookClick}
              className="px-3.5 py-1.5 rounded-full bg-[#D4AF37] text-[#120E0D] font-bold text-xs uppercase tracking-wider"
            >
              Reserve
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#E8DCC4] hover:text-[#D4AF37] focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#1A1412] border-b border-[#3A2E2B] px-6 py-6 space-y-4 shadow-2xl animate-fadeIn">
          <button 
            onClick={() => scrollToSection('menu')}
            className="block w-full text-left py-2 text-base font-medium text-[#E8DCC4] hover:text-[#D4AF37]"
          >
            Menu Highlights
          </button>
          <button 
            onClick={() => scrollToSection('atmosphere')}
            className="block w-full text-left py-2 text-base font-medium text-[#E8DCC4] hover:text-[#D4AF37]"
          >
            Atmosphere & Story
          </button>
          <button 
            onClick={() => scrollToSection('reserve')}
            className="block w-full text-left py-2 text-base font-medium text-[#E8DCC4] hover:text-[#D4AF37]"
          >
            Reserve a Table
          </button>
          <div className="pt-4 border-t border-[#3A2E2B] flex items-center justify-between">
            <a 
              href={`tel:${settings.restaurant_phone}`}
              className="text-xs text-[#C5A059] flex items-center gap-2"
            >
              <Phone className="w-4 h-4" />
              {settings.restaurant_phone}
            </a>
            <button
              onClick={() => { setMobileMenuOpen(false); onAdminClick(); }}
              className="px-3 py-1.5 text-xs text-[#C5A059] border border-[#3A2E2B] rounded-lg flex items-center gap-1.5"
            >
              <Shield className="w-3.5 h-3.5" />
              Admin Login
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
