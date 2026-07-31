import React from 'react';
import { Reservation, RestaurantSettings } from '../../types';
import { CheckCircle2, Calendar, Clock, Users, MapPin, Phone, Mail, FileText, X, Download, Share2 } from 'lucide-react';

interface ConfirmationModalProps {
  reservation: Reservation;
  settings: RestaurantSettings;
  onClose: () => void;
}

export const ConfirmationModal: React.FC<ConfirmationModalProps> = ({
  reservation,
  settings,
  onClose
}) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      
      <div className="bg-[#1A1412] border border-[#3A2E2B] rounded-3xl max-w-lg w-full p-6 sm:p-8 relative shadow-2xl overflow-hidden [color-scheme:dark]">
        
        {/* Top Metallic Accent */}
        <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[#D4AF37] via-[#C5A059] to-[#997528]" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-[#E8DCC4]/60 hover:text-[#FDFBF7] hover:bg-[#2A201C] rounded-full transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Icon */}
        <div className="text-center mb-6">
          <div className="w-16 h-16 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/40 flex items-center justify-center mx-auto mb-3 text-[#D4AF37] shadow-lg shadow-[#D4AF37]/10">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#C5A059]">
            Reservation Confirmed
          </span>
          <h3 className="font-serif text-2xl font-bold text-[#FDFBF7] mt-1">
            We Look Forward to Welcoming You
          </h3>
          <p className="text-xs text-[#E8DCC4]/70 mt-1 font-light">
            A confirmation email has been dispatched to <span className="text-[#D4AF37] font-medium">{reservation.email}</span>
          </p>
        </div>

        {/* Reservation Card Details */}
        <div className="bg-[#120E0D] border border-[#2A201C] rounded-2xl p-5 space-y-4 mb-6">
          
          <div className="flex items-center justify-between pb-3 border-b border-[#2A201C]">
            <span className="text-xs text-[#E8DCC4]/60 uppercase tracking-wider">Booking Ref</span>
            <span className="font-mono text-sm font-bold text-[#D4AF37]">#{reservation.id.toUpperCase()}</span>
          </div>

          <div className="grid grid-cols-2 gap-4 text-xs">
            
            <div className="space-y-1">
              <span className="text-[#E8DCC4]/60 flex items-center gap-1.5 text-[11px]">
                <Calendar className="w-3.5 h-3.5 text-[#C5A059]" /> Date
              </span>
              <span className="font-semibold text-[#FDFBF7] block">
                {reservation.reservation_date}
              </span>
            </div>

            <div className="space-y-1">
              <span className="text-[#E8DCC4]/60 flex items-center gap-1.5 text-[11px]">
                <Clock className="w-3.5 h-3.5 text-[#C5A059]" /> Time
              </span>
              <span className="font-semibold text-[#FDFBF7] block">
                {reservation.start_time} - {reservation.end_time}
              </span>
            </div>

            <div className="space-y-1">
              <span className="text-[#E8DCC4]/60 flex items-center gap-1.5 text-[11px]">
                <Users className="w-3.5 h-3.5 text-[#C5A059]" /> Party Size
              </span>
              <span className="font-semibold text-[#FDFBF7] block">
                {reservation.party_size} {reservation.party_size === 1 ? 'Guest' : 'Guests'}
              </span>
            </div>

            <div className="space-y-1">
              <span className="text-[#E8DCC4]/60 flex items-center gap-1.5 text-[11px]">
                <MapPin className="w-3.5 h-3.5 text-[#C5A059]" /> Assigned Space
              </span>
              <span className="font-semibold text-[#D4AF37] block">
                {reservation.table_name || 'Reserved Table'}
              </span>
            </div>

          </div>

          <div className="pt-3 border-t border-[#2A201C] space-y-1 text-xs">
            <span className="text-[#E8DCC4]/60 text-[11px] block">Guest Name</span>
            <span className="font-medium text-[#FDFBF7]">{reservation.full_name} ({reservation.phone})</span>
          </div>

          {reservation.special_requests && (
            <div className="pt-2 border-t border-[#2A201C] text-xs">
              <span className="text-[#E8DCC4]/60 text-[11px] block flex items-center gap-1">
                <FileText className="w-3 h-3 text-[#C5A059]" /> Special Requests
              </span>
              <p className="text-[#E8DCC4] italic mt-0.5 text-[11px]">"{reservation.special_requests}"</p>
            </div>
          )}

        </div>

        {/* Location & Dress Code Note */}
        <div className="text-[11px] text-[#E8DCC4]/70 space-y-1 mb-6 text-center bg-[#2A201C]/50 p-3 rounded-xl border border-[#3A2E2B]">
          <p className="font-medium text-[#D4AF37]">{settings.restaurant_name}</p>
          <p>{settings.restaurant_address}</p>
          <p className="text-[10px] text-[#E8DCC4]/50">Dress Code: Smart Elegant / Formal Attire</p>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <button
            onClick={handlePrint}
            className="flex-1 py-3 rounded-xl bg-[#2A201C] border border-[#3A2E2B] text-[#E8DCC4] font-semibold text-xs uppercase tracking-wider hover:bg-[#3A2E2B] transition-colors flex items-center justify-center gap-2"
          >
            <Download className="w-4 h-4" /> Save / Print
          </button>

          <button
            onClick={onClose}
            className="flex-1 py-3 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-[#120E0D] font-bold text-xs uppercase tracking-wider hover:brightness-110 transition-all shadow-lg"
          >
            Done
          </button>
        </div>

      </div>
    </div>
  );
};
