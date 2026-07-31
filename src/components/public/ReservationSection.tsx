import React, { useState, useEffect } from 'react';
import { 
  RestaurantTable, 
  Reservation, 
  BusinessHours, 
  BlockedDate, 
  RestaurantSettings,
  TimeSlot 
} from '../../types';
import { calculateAvailableSlots } from '../../lib/availability';
import { dataService } from '../../lib/dataService';
import { ConfirmationModal } from './ConfirmationModal';
import { Calendar, Users, Clock, User, Mail, Phone, MessageSquare, Check, Sparkles, AlertCircle, ArrowRight, ArrowLeft } from 'lucide-react';

interface ReservationSectionProps {
  settings: RestaurantSettings;
  businessHours: BusinessHours[];
  blockedDates: BlockedDate[];
  tables: RestaurantTable[];
  reservations: Reservation[];
  initialPartySize?: number;
  initialDate?: string;
  onReservationCreated: () => void;
}

export const ReservationSection: React.FC<ReservationSectionProps> = ({
  settings,
  businessHours,
  blockedDates,
  tables,
  reservations,
  initialPartySize = 2,
  initialDate,
  onReservationCreated
}) => {
  // Wizard State
  const [step, setStep] = useState<number>(1);
  
  // Step 1: Party Size
  const [partySize, setPartySize] = useState<number>(initialPartySize);
  
  // Step 2: Date & Time Slot
  const [selectedDate, setSelectedDate] = useState<string>(
    initialDate || new Date().toISOString().split('T')[0]
  );
  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null);

  // Step 3: Guest Info
  const [fullName, setFullName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [specialRequests, setSpecialRequests] = useState<string>('');

  // Status
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmedReservation, setConfirmedReservation] = useState<Reservation | null>(null);

  // Recalculate available slots whenever partySize, selectedDate, tables, reservations, or hours change
  const availability = calculateAvailableSlots(
    selectedDate,
    partySize,
    settings,
    businessHours,
    blockedDates,
    tables,
    reservations
  );

  // Auto-reset slot if parameters change
  useEffect(() => {
    setSelectedSlot(null);
  }, [selectedDate, partySize]);

  // Handle Submission
  const handleSubmitBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSlot) {
      setErrorMsg('Please select an available time slot.');
      return;
    }
    if (!fullName.trim() || !email.trim() || !phone.trim()) {
      setErrorMsg('Please complete all required contact fields.');
      return;
    }

    setIsSubmitting(true);
    setErrorMsg(null);

    try {
      const created = await dataService.createReservation({
        full_name: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        party_size: partySize,
        table_id: selectedSlot.tableId,
        reservation_date: selectedDate,
        start_time: selectedSlot.timeString,
        end_time: calculateEndTime(selectedSlot.timeString, settings.default_reservation_duration_minutes || 90),
        status: 'confirmed',
        special_requests: specialRequests.trim() || undefined
      });

      // Format with table name for confirmation
      const assignedTable = tables.find(t => t.id === selectedSlot.tableId);
      const fullCreated: Reservation = {
        ...created,
        table_name: assignedTable?.table_name || selectedSlot.tableName || 'Main Dining Table'
      };

      setConfirmedReservation(fullCreated);
      onReservationCreated();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to submit reservation. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Helper to compute end_time string
  const calculateEndTime = (startStr: string, durationMins: number): string => {
    const [h, m] = startStr.split(':').map(Number);
    const date = new Date(2000, 0, 1, h, m + durationMins);
    const endH = date.getHours().toString().padStart(2, '0');
    const endM = date.getMinutes().toString().padStart(2, '0');
    return `${endH}:${endM}`;
  };

  return (
    <section id="reserve" className="py-24 bg-[#120E0D] relative border-t border-[#2A201C]">
      
      {/* Background Accent */}
      <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#1A1412] border border-[#3A2E2B] text-[#D4AF37] text-xs font-semibold uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5" /> Direct Table Booking
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#FDFBF7] mb-3">
            Reserve Your Experience
          </h2>
          <p className="text-sm text-[#E8DCC4]/80 font-light max-w-xl mx-auto">
            Select your preferred dining time and guest count. Table availability is updated in real-time.
          </p>
        </div>

        {/* Wizard Steps Indicator */}
        <div className="flex items-center justify-between mb-10 max-w-md mx-auto relative">
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-[#2A201C] -translate-y-1/2 -z-10" />
          
          {[
            { num: 1, label: 'Party' },
            { num: 2, label: 'Date & Time' },
            { num: 3, label: 'Guest Info' }
          ].map((s) => (
            <div key={s.num} className="flex flex-col items-center">
              <div 
                className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs transition-all ${
                  step === s.num
                    ? 'bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-[#120E0D] shadow-lg shadow-[#D4AF37]/20 ring-4 ring-[#D4AF37]/20 scale-110'
                    : step > s.num
                    ? 'bg-[#D4AF37] text-[#120E0D]'
                    : 'bg-[#1A1412] text-[#E8DCC4]/50 border border-[#3A2E2B]'
                }`}
              >
                {step > s.num ? <Check className="w-4 h-4 stroke-[3]" /> : s.num}
              </div>
              <span className={`text-[11px] font-medium mt-2 uppercase tracking-wider ${
                step === s.num ? 'text-[#D4AF37]' : 'text-[#E8DCC4]/60'
              }`}>
                {s.label}
              </span>
            </div>
          ))}
        </div>

        {/* Form Container */}
        <div className="bg-[#1A1412] border border-[#3A2E2B] rounded-3xl p-6 sm:p-10 shadow-2xl relative">
          
          {errorMsg && (
            <div className="mb-6 p-4 rounded-xl bg-red-950/60 border border-red-800/80 text-red-200 text-xs flex items-center gap-3">
              <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* STEP 1: PARTY SIZE */}
          {step === 1 && (
            <div className="space-y-8 animate-fadeIn">
              <div>
                <h3 className="font-serif text-xl font-bold text-[#FDFBF7] mb-2 flex items-center gap-2">
                  <Users className="w-5 h-5 text-[#D4AF37]" /> How many guests will be joining us?
                </h3>
                <p className="text-xs text-[#E8DCC4]/70">
                  For parties larger than {settings.max_party_size || 10}, please contact our event coordinator at {settings.restaurant_phone}.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                {Array.from({ length: settings.max_party_size || 10 }, (_, i) => i + 1).map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setPartySize(size)}
                    className={`py-4 rounded-2xl border text-center transition-all ${
                      partySize === size
                        ? 'bg-gradient-to-br from-[#D4AF37]/20 to-[#120E0D] border-[#D4AF37] text-[#FDFBF7] shadow-lg shadow-[#D4AF37]/10 ring-2 ring-[#D4AF37]/30 scale-105'
                        : 'bg-[#120E0D] border-[#2A201C] text-[#E8DCC4]/80 hover:border-[#D4AF37]/40 hover:text-[#FDFBF7]'
                    }`}
                  >
                    <span className="block font-serif text-2xl font-bold">{size}</span>
                    <span className="text-[10px] text-[#C5A059] uppercase tracking-wider font-semibold">
                      {size === 1 ? 'Guest' : 'Guests'}
                    </span>
                  </button>
                ))}
              </div>

              <div className="flex justify-end pt-4 border-t border-[#2A201C]">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="px-8 py-3.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-[#120E0D] font-bold text-xs uppercase tracking-widest hover:brightness-110 shadow-lg shadow-[#D4AF37]/20 transition-all flex items-center gap-2"
                >
                  <span>Select Date & Time</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: DATE & TIME SLOTS */}
          {step === 2 && (
            <div className="space-y-8 animate-fadeIn">
              <div>
                <h3 className="font-serif text-xl font-bold text-[#FDFBF7] mb-2 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-[#D4AF37]" /> Select Reservation Date & Time
                </h3>
                <p className="text-xs text-[#E8DCC4]/70">
                  Party of <span className="text-[#D4AF37] font-semibold">{partySize} {partySize === 1 ? 'guest' : 'guests'}</span>
                </p>
              </div>

              {/* Date Input */}
              <div className="max-w-xs">
                <label className="block text-xs uppercase tracking-wider text-[#C5A059] font-semibold mb-2">
                  Reservation Date
                </label>
                <input
                  type="date"
                  value={selectedDate}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full bg-[#120E0D] border border-[#3A2E2B] rounded-xl px-4 py-3 text-[#FDFBF7] text-sm focus:border-[#D4AF37] focus:outline-none [color-scheme:dark]"
                />
              </div>

              {/* Available Time Slots Grid */}
              <div className="space-y-3">
                <label className="block text-xs uppercase tracking-wider text-[#C5A059] font-semibold">
                  Available Seating Times
                </label>

                {availability.isBlocked ? (
                  <div className="p-6 rounded-2xl bg-[#2A201C]/60 border border-amber-900/40 text-center text-amber-200 text-xs">
                    <p className="font-semibold text-amber-400 mb-1">Date Unavailable</p>
                    <p>{availability.blockedReason || 'The restaurant is reserved for a private event on this date.'}</p>
                  </div>
                ) : !availability.isOpenDay ? (
                  <div className="p-6 rounded-2xl bg-[#2A201C]/60 border border-[#3A2E2B] text-center text-[#E8DCC4]/70 text-xs">
                    <p className="font-semibold text-[#D4AF37] mb-1">Closed on Selected Day</p>
                    <p>Please select another day of the week.</p>
                  </div>
                ) : availability.slots.length === 0 ? (
                  <div className="p-6 rounded-2xl bg-[#2A201C]/60 border border-[#3A2E2B] text-center text-[#E8DCC4]/70 text-xs">
                    <p className="font-semibold text-[#D4AF37] mb-1">Fully Booked for Selected Party & Date</p>
                    <p>{availability.message || 'Try selecting a different date or party size.'}</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {availability.slots.map((slot, index) => {
                      const isSelected = selectedSlot?.timeString === slot.timeString;
                      return (
                        <button
                          key={index}
                          type="button"
                          onClick={() => setSelectedSlot(slot)}
                          className={`p-3 rounded-xl border text-center transition-all ${
                            isSelected
                              ? 'bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-[#120E0D] font-bold border-[#D4AF37] shadow-lg shadow-[#D4AF37]/20 scale-105'
                              : 'bg-[#120E0D] border-[#2A201C] text-[#FDFBF7] hover:border-[#D4AF37]/50 hover:bg-[#2A201C]/50'
                          }`}
                        >
                          <span className="block font-serif text-sm font-bold">{slot.label}</span>
                          <span className={`text-[10px] block mt-0.5 ${isSelected ? 'text-[#120E0D]/80 font-medium' : 'text-[#C5A059]'}`}>
                            Available Table
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Navigation */}
              <div className="flex items-center justify-between pt-6 border-t border-[#2A201C]">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-6 py-3 rounded-full bg-[#120E0D] border border-[#3A2E2B] text-[#E8DCC4] text-xs font-semibold uppercase tracking-wider hover:bg-[#2A201C] transition-colors flex items-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>

                <button
                  type="button"
                  disabled={!selectedSlot}
                  onClick={() => {
                    if (selectedSlot) setStep(3);
                  }}
                  className={`px-8 py-3.5 rounded-full text-xs uppercase tracking-widest font-bold flex items-center gap-2 transition-all ${
                    selectedSlot
                      ? 'bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-[#120E0D] shadow-lg hover:brightness-110'
                      : 'bg-[#2A201C] text-[#E8DCC4]/40 cursor-not-allowed'
                  }`}
                >
                  <span>Enter Details</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          )}

          {/* STEP 3: GUEST INFORMATION */}
          {step === 3 && (
            <form onSubmit={handleSubmitBooking} className="space-y-6 animate-fadeIn">
              <div>
                <h3 className="font-serif text-xl font-bold text-[#FDFBF7] mb-1">
                  Guest Contact & Preferences
                </h3>
                <p className="text-xs text-[#E8DCC4]/70">
                  Booking for <span className="text-[#D4AF37] font-semibold">{partySize} guests</span> on <span className="text-[#D4AF37] font-semibold">{selectedDate}</span> at <span className="text-[#D4AF37] font-semibold">{selectedSlot?.label}</span>
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#C5A059] font-semibold mb-1.5 flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5" /> Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Victoria Vance"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full bg-[#120E0D] border border-[#3A2E2B] rounded-xl px-4 py-3 text-sm text-[#FDFBF7] focus:border-[#D4AF37] focus:outline-none placeholder-[#E8DCC4]/30"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#C5A059] font-semibold mb-1.5 flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5" /> Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. victoria@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#120E0D] border border-[#3A2E2B] rounded-xl px-4 py-3 text-sm text-[#FDFBF7] focus:border-[#D4AF37] focus:outline-none placeholder-[#E8DCC4]/30"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs uppercase tracking-wider text-[#C5A059] font-semibold mb-1.5 flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5" /> Mobile Phone *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +1 (555) 234-5678"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-[#120E0D] border border-[#3A2E2B] rounded-xl px-4 py-3 text-sm text-[#FDFBF7] focus:border-[#D4AF37] focus:outline-none placeholder-[#E8DCC4]/30"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs uppercase tracking-wider text-[#C5A059] font-semibold mb-1.5 flex items-center gap-1.5">
                    <MessageSquare className="w-3.5 h-3.5" /> Special Requests / Dietary Notes (Optional)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="e.g., Celebrating a birthday, gluten allergy, quiet table preference..."
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                    className="w-full bg-[#120E0D] border border-[#3A2E2B] rounded-xl px-4 py-3 text-sm text-[#FDFBF7] focus:border-[#D4AF37] focus:outline-none placeholder-[#E8DCC4]/30"
                  />
                </div>

              </div>

              {/* Terms Note */}
              <p className="text-[11px] text-[#E8DCC4]/50 leading-relaxed pt-2">
                By confirming, you agree to Aurelia's reservation policy. Cancellations are accepted up to 2 hours prior to seating.
              </p>

              {/* Navigation & Submit */}
              <div className="flex items-center justify-between pt-6 border-t border-[#2A201C]">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="px-6 py-3 rounded-full bg-[#120E0D] border border-[#3A2E2B] text-[#E8DCC4] text-xs font-semibold uppercase tracking-wider hover:bg-[#2A201C] transition-colors flex items-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-8 py-3.5 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#C5A059] to-[#997528] text-[#120E0D] font-bold text-xs uppercase tracking-widest hover:brightness-110 shadow-xl shadow-[#D4AF37]/20 transition-all flex items-center gap-2"
                >
                  {isSubmitting ? (
                    <span>Confirming...</span>
                  ) : (
                    <>
                      <span>Complete Reservation</span>
                      <Check className="w-4 h-4 stroke-[3]" />
                    </>
                  )}
                </button>
              </div>

            </form>
          )}

        </div>

      </div>

      {/* Confirmation Modal Overlay */}
      {confirmedReservation && (
        <ConfirmationModal
          reservation={confirmedReservation}
          settings={settings}
          onClose={() => {
            setConfirmedReservation(null);
            setStep(1);
          }}
        />
      )}

    </section>
  );
};
