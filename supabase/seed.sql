-- Optional sample catalog. Existing workshops are preserved when run again.
with first_saturday as (
  select (date_trunc('week', now() at time zone 'America/New_York')::date + 5
    + case when extract(isodow from now() at time zone 'America/New_York') >= 6 then 7 else 0 end) as day
)
insert into public.events (
  id, title, category, description, starts_at, duration_minutes,
  venue, image_key, capacity, seats_remaining, featured, published
)
select example.id, example.title, example.category, example.description,
  ((first_saturday.day + example.day_offset) + example.start_time) at time zone 'America/New_York',
  example.duration_minutes, example.venue, example.image_key, example.capacity,
  example.seats_remaining, example.featured, true
from first_saturday
cross join (values
  ('wheel-throwing', 'Wheel throwing', 'Ceramics', 'Center a lump of clay, pull your first walls, and leave with a bowl shaped by your own hands.',
    0, time '11:00', 150, 'Clay Room, Greenpoint', 'ceramics', 10, 4, true),
  ('intro-to-linocut', 'Intro to linocut', 'Printmaking', 'Carve a small relief block and make a short edition of prints to take home.',
    1, time '13:00', 120, 'Ink House, Bushwick', 'print', 10, 6, false),
  ('shooting-on-film', 'Shooting on film', 'Photography', 'Get comfortable with a 35mm camera, then take it out for a guided photo walk.',
    7, time '10:30', 120, 'Frame Lab, Williamsburg', 'film', 8, 1, false),
  ('shape-a-wooden-spoon', 'Shape a wooden spoon', 'Woodworking', 'Learn to read the grain and carve a useful wooden spoon with hand tools.',
    8, time '13:00', 180, 'Bench Studio, Red Hook', 'wood', 8, 0, false)
) as example (id, title, category, description, day_offset, start_time, duration_minutes,
  venue, image_key, capacity, seats_remaining, featured)
on conflict (id) do nothing;
