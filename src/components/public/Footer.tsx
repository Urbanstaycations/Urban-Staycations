import React from 'react';
import { RestaurantSettings, BusinessHours } from '../../types';
import { UtensilsCrossed, MapPin, Phone, Mail, Clock, Shield, Heart } from 'lucide-react';

interface FooterProps {
  settings: RestaurantSettings;
  businessHours: BusinessHours[];
  onAdminClick: () => void;
}

const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export const Footer: React.FC<FooterProps> = ({ settings, businessHours, onAdminClick }) => {
  return (
    <footer className="bg-[#0D0A09] text-[#E8DCC4]/80 border-t border-[#2A201C] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-[#2A201C]">
          
          {/* Brand Info */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#8B6508] p-0.5 shadow-lg">
                <div className="w-full h-full bg-[#1A1412] rounded-full flex items-center justify-center">
                  <UtensilsCrossed className="w-4 h-4 text-[#D4AF37]" />
                </div>
              </div>
              <span className="font-serif text-xl font-bold tracking-wider text-[#FDFBF7] uppercase">
                {settings.restaurant_name || 'Aurelia'}
              </span>
            </div>
            <p className="text-xs text-[#E8DCC4]/60 font-light leading-relaxed">
              Exquisite modern gastronomy and artisanal mixology in an intimate luxury setting.
            </p>
            <div className="pt-2">
              <button
                onClick={onAdminClick}
                className="text-xs text-[#C5A059] hover:text-[#D4AF37] flex items-center gap-1.5 transition-colors underline decoration-[#C5A059]/40"
              >
                <Shield className="w-3.5 h-3.5" /> Staff & Manager Dashboard
              </button>
            </div>
          </div>

          {/* Location & Contact */}
          <div className="space-y-3">
            <h4 className="font-serif text-sm font-bold text-[#FDFBF7] uppercase tracking-wider text-[#D4AF37]">
              Location & Contact
            </h4>
            <ul className="space-y-2.5 text-xs text-[#E8DCC4]/80">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                <span>{settings.restaurant_address}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#C5A059] shrink-0" />
                <a href={`tel:${settings.restaurant_phone}`} className="hover:text-[#D4AF37] transition-colors">
                  {settings.restaurant_phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#C5A059] shrink-0" />
                <a href={`mailto:${settings.restaurant_email}`} className="hover:text-[#D4AF37] transition-colors">
                  {settings.restaurant_email}
                </a>
              </li>
            </ul>
          </div>

          {/* Business Hours */}
          <div className="space-y-3 md:col-span-2">
            <h4 className="font-serif text-sm font-bold text-[#FDFBF7] uppercase tracking-wider text-[#D4AF37]">
              Dining Hours
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs">
              {businessHours.map((bh) => (
                <div key={bh.weekday} className="flex justify-between py-1 border-b border-[#1A1412]">
                  <span className="text-[#E8DCC4]/60">{WEEKDAYS[bh.weekday]}</span>
                  <span className="font-medium text-[#FDFBF7]">
                    {bh.is_open ? `${bh.start_time} - ${bh.end_time}` : 'Closed'}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#E8DCC4]/50 gap-4">
          <p>© {new Date().getFullYear()} {settings.restaurant_name}. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Crafted for fine dining excellence
          </p>
        </div>

      </div>
    </footer>
  );
};
