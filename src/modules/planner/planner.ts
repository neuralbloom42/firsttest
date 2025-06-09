export interface Itinerary {
  destination: string;
  days: number;
  budget: number;
  preferences?: string[];
}

export interface PlannedTrip {
  destination: string;
  totalCost: number;
  message: string;
}

export function planTrip(itin: Itinerary): PlannedTrip {
  const costPerDay = 100;
  const totalCost = itin.days * costPerDay;
  if (totalCost > itin.budget) {
    return {
      destination: itin.destination,
      totalCost,
      message: 'Budget too low for desired trip.'
    };
  }
  return {
    destination: itin.destination,
    totalCost,
    message: 'Trip planned successfully.'
  };
}
