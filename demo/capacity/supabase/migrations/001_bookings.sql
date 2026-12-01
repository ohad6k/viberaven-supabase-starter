CREATE TABLE public.bookings (
  id text PRIMARY KEY,
  event_id text NOT NULL,
  slot smallint NOT NULL CHECK (slot BETWEEN 1 AND 2),
  UNIQUE (event_id, slot)
);
