import type { CalendarEvent, CurrentDate, Staff } from '@/types/calendar';

// Use a leap year for profile validation so February 29 is a valid birthday.
export function isValidBirthday(value: string, year = 2000): boolean {
  if (!/^\d{2}-\d{2}$/.test(value)) return false;
  const [month, day] = value.split('-').map(Number);
  return month >= 1 && month <= 12 && day >= 1 && day <= new Date(year, month, 0).getDate();
}

export function getStaffBirthdays(
  staff: Staff[],
  view: CurrentDate,
  manualEvents: CalendarEvent[]
): CalendarEvent[] {
  if (view.year < 2027) return [];
  const month = String(view.month + 1).padStart(2, '0');
  const birthdays: CalendarEvent[] = [];

  for (const person of staff) {
    const birthday = person.birthday;
    if (!birthday?.startsWith(month + '-') || !isValidBirthday(birthday, view.year)) continue;
    const date = view.year + '-' + birthday;
    const alreadyEntered = manualEvents.some(
      (event) =>
        event.type === 'Birthday' &&
        event.start === date &&
        event.staff.some((member) => member.id === person.id)
    );
    if (alreadyEntered) continue;
    birthdays.push({
      id: 'birthday/' + person.id + '/' + view.year,
      source: 'staff-birthday',
      type: 'Birthday',
      class: 'birthday',
      staff: [person],
      start: date,
      end: date,
      details: '',
      closed: 'none'
    });
  }
  return birthdays;
}
