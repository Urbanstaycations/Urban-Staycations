import { 
  RestaurantTable, 
  Reservation, 
  BusinessHours, 
  BlockedDate, 
  RestaurantSettings,
  TimeSlot 
} from '../types';

export interface AvailabilityResult {
  slots: TimeSlot[];
  isBlocked: boolean;
  blockedReason?: string;
  isOpenDay: boolean;
  message?: string;
}

/**
 * Format Date object into "HH:mm" time string
 */
export function formatTime24(date: Date): string {
  const hours = date.getHours().toString().padStart(2, '0');
  const minutes = date.getMinutes().toString().padStart(2, '0');
  return `${hours}:${minutes}`;
}

/**
 * Format Date object into readable "6:30 PM" label
 */
export function formatTime12(date: Date): string {
  let hours = date.getHours();
  const minutes = date.getMinutes().toString().padStart(2, '0');
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12;
  hours = hours ? hours : 12; // hour '0' should be '12'
  return `${hours}:${minutes} ${ampm}`;
}

/**
 * Parse date string "YYYY-MM-DD" and time string "HH:mm" into Date object
 */
export function parseDateTime(dateStr: string, timeStr: string): Date {
  const [year, month, day] = dateStr.split('-').map(Number);
  const [hours, minutes] = timeStr.split(':').map(Number);
  return new Date(year, month - 1, day, hours, minutes, 0, 0);
}

/**
 * Generate available slots for a given date and party size
 */
export function calculateAvailableSlots(
  selectedDateStr: string, // "YYYY-MM-DD"
  partySize: number,
  settings: RestaurantSettings,
  businessHours: BusinessHours[],
  blockedDates: BlockedDate[],
  tables: RestaurantTable[],
  existingReservations: Reservation[]
): AvailabilityResult {
  if (!selectedDateStr) {
    return { slots: [], isBlocked: false, isOpenDay: true, message: 'Please select a date.' };
  }

  // 1. Check max party size
  if (partySize > settings.max_party_size) {
    return {
      slots: [],
      isBlocked: false,
      isOpenDay: true,
      message: `Maximum online party size is ${settings.max_party_size}. Please contact us directly for private dining or large group bookings.`
    };
  }

  // 2. Check blocked dates
  const matchedBlocked = blockedDates.find(b => b.blocked_date === selectedDateStr);
  if (matchedBlocked) {
    return {
      slots: [],
      isBlocked: true,
      blockedReason: matchedBlocked.reason || 'Closed for private event',
      isOpenDay: false
    };
  }

  // 3. Find business hours for selected date's day of week
  const [year, month, day] = selectedDateStr.split('-').map(Number);
  const selectedDateObj = new Date(year, month - 1, day);
  const weekday = selectedDateObj.getDay(); // 0 = Sun, 1 = Mon...

  const dayHours = businessHours.find(bh => bh.weekday === weekday);
  if (!dayHours || !dayHours.is_open) {
    return {
      slots: [],
      isBlocked: false,
      isOpenDay: false,
      message: 'The restaurant is closed on this day.'
    };
  }

  // 4. Get active tables with sufficient capacity
  const eligibleTables = tables.filter(t => t.is_active && t.capacity >= partySize);
  if (eligibleTables.length === 0) {
    return {
      slots: [],
      isBlocked: false,
      isOpenDay: true,
      message: `No active tables available for a party of ${partySize}.`
    };
  }

  // Sort eligible tables by capacity ascending (assign smallest suitable table first)
  eligibleTables.sort((a, b) => a.capacity - b.capacity);

  // 5. Parse business start and end times for the day
  const dayStart = parseDateTime(selectedDateStr, dayHours.start_time);
  const dayEnd = parseDateTime(selectedDateStr, dayHours.end_time);

  // Default duration
  const durationMs = (settings.default_reservation_duration_minutes || 90) * 60 * 1000;
  const slotIntervalMs = (settings.slot_interval_minutes || 30) * 60 * 1000;
  const bookingNoticeMs = (settings.booking_notice_hours || 2) * 60 * 60 * 1000;
  const now = new Date();

  // Non-cancelled reservations on selected date
  const activeRes = existingReservations.filter(r => {
    return r.reservation_date === selectedDateStr && r.status !== 'cancelled';
  });

  const slots: TimeSlot[] = [];

  // Iterate from dayStart to (dayEnd - durationMs)
  let currentSlotStart = new Date(dayStart.getTime());

  while (currentSlotStart.getTime() + durationMs <= dayEnd.getTime()) {
    const currentSlotEnd = new Date(currentSlotStart.getTime() + durationMs);

    // Check booking notice rule
    if (currentSlotStart.getTime() - now.getTime() >= bookingNoticeMs) {
      // Find an available eligible table for this slot
      let assignedTable: RestaurantTable | null = null;

      for (const table of eligibleTables) {
        // Check if table overlaps with any existing non-cancelled reservation
        const isTableOccupied = activeRes.some(res => {
          if (res.table_id !== table.id) return false;

          const existingStart = parseDateTime(res.reservation_date, res.start_time);
          const existingEnd = parseDateTime(res.reservation_date, res.end_time);

          // Overlap condition: new_start < existing_end AND new_end > existing_start
          return currentSlotStart.getTime() < existingEnd.getTime() && 
                 currentSlotEnd.getTime() > existingStart.getTime();
        });

        if (!isTableOccupied) {
          assignedTable = table;
          break; // Found suitable free table!
        }
      }

      if (assignedTable) {
        slots.push({
          start: currentSlotStart,
          end: currentSlotEnd,
          label: formatTime12(currentSlotStart),
          timeString: formatTime24(currentSlotStart),
          tableId: assignedTable.id,
          tableName: assignedTable.table_name
        });
      }
    }

    // Step forward by slot_interval_minutes
    currentSlotStart = new Date(currentSlotStart.getTime() + slotIntervalMs);
  }

  return {
    slots,
    isBlocked: false,
    isOpenDay: true,
    message: slots.length === 0 ? 'No available time slots for the selected party size and date.' : undefined
  };
}
