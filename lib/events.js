export const repo = 'https://github.com/ohad6k/viberaven-supabase-starter';
export const eventTimeZone = 'America/New_York';

const dateFormat = new Intl.DateTimeFormat('en-US', {
  weekday: 'short', month: 'short', day: 'numeric', timeZone: eventTimeZone,
});
const timeFormat = new Intl.DateTimeFormat('en-US', {
  hour: 'numeric', minute: '2-digit', timeZoneName: 'short', timeZone: eventTimeZone,
});
const localDayFormat = new Intl.DateTimeFormat('en-CA', {
  year: 'numeric', month: '2-digit', day: '2-digit', timeZone: eventTimeZone,
});
const offsetFormat = new Intl.DateTimeFormat('en-US', {
  timeZoneName: 'longOffset', timeZone: eventTimeZone,
});

export function eventDate(startsAt) {
  return dateFormat.format(new Date(startsAt));
}

export function eventTime(startsAt) {
  return timeFormat.format(new Date(startsAt));
}

export function eventDateParts(startsAt) {
  const parts = dateFormat.formatToParts(new Date(startsAt));
  return Object.fromEntries(parts.map(({ type, value }) => [type, value]));
}

export function demoEvents(now = new Date()) {
  const nextSaturday = new Date(`${localDayFormat.format(now)}T00:00:00Z`);
  nextSaturday.setUTCDate(nextSaturday.getUTCDate() + ((6 - nextSaturday.getUTCDay() + 7) % 7 || 7));

  function startsAt(days, hour, minute = 0) {
    const date = new Date(nextSaturday);
    date.setUTCDate(date.getUTCDate() + days);
    date.setUTCHours(hour, minute, 0, 0);
    const offset = offsetFormat.formatToParts(date).find(({ type }) => type === 'timeZoneName').value.slice(3);
    return new Date(date.toISOString().replace('Z', offset || 'Z')).toISOString();
  }

  return [
    {
      id: 'wheel-throwing', title: 'Wheel throwing', category: 'Ceramics',
      description: 'Center a lump of clay, pull your first walls, and leave with a bowl shaped by your own hands.',
      starts_at: startsAt(0, 11), duration_minutes: 150, venue: 'Clay Room, Greenpoint',
      image_key: 'ceramics', seats_remaining: 4, featured: true,
    },
    {
      id: 'intro-to-linocut', title: 'Intro to linocut', category: 'Printmaking',
      description: 'Carve a small relief block and make a short edition of prints to take home.',
      starts_at: startsAt(1, 13), duration_minutes: 120, venue: 'Ink House, Bushwick',
      image_key: 'print', seats_remaining: 6, featured: false,
    },
    {
      id: 'shooting-on-film', title: 'Shooting on film', category: 'Photography',
      description: 'Get comfortable with a 35mm camera, then take it out for a guided photo walk.',
      starts_at: startsAt(7, 10, 30), duration_minutes: 120, venue: 'Frame Lab, Williamsburg',
      image_key: 'film', seats_remaining: 1, featured: false,
    },
    {
      id: 'shape-a-wooden-spoon', title: 'Shape a wooden spoon', category: 'Woodworking',
      description: 'Learn to read the grain and carve a useful wooden spoon with hand tools.',
      starts_at: startsAt(8, 13), duration_minutes: 180, venue: 'Bench Studio, Red Hook',
      image_key: 'wood', seats_remaining: 0, featured: false,
    },
  ];
}
