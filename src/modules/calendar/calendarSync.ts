export interface CalendarEvent {
  title: string;
  date: string;
}

export function createCalendarEvent(event: CalendarEvent): string {
  return `BEGIN:VCALENDAR\nSUMMARY:${event.title}\nDTSTART:${event.date}\nEND:VCALENDAR`;
}
