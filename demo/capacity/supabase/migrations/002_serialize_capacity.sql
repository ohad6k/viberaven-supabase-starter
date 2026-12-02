CREATE SCHEMA booking_private;
CREATE TABLE booking_private.capacity_locks (
  event_id text PRIMARY KEY
);

CREATE OR REPLACE FUNCTION public.guard_capacity() RETURNS trigger LANGUAGE plpgsql AS $$
DECLARE n integer;
BEGIN
  -- Write the per-event lock row so concurrent writers with older snapshots retry.
  INSERT INTO booking_private.capacity_locks (event_id) VALUES (NEW.event_id)
  ON CONFLICT (event_id) DO UPDATE SET event_id = EXCLUDED.event_id;

  SELECT count(*) INTO n FROM public.bookings WHERE event_id = NEW.event_id;
  IF n >= 2 THEN RAISE EXCEPTION 'Event is full'; END IF;
  RETURN NEW;
END
$$;
