export interface BookingRequest {
  trip: string;
  payWithToken?: boolean;
}

export function confirmBooking(req: BookingRequest): string {
  return `Booking confirmed for ${req.trip}. Paid with ${req.payWithToken ? 'TRiP token' : 'card'}.`;
}
