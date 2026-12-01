create table public.events (
  id text primary key check (char_length(id) <= 80 and id ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title text not null,
  category text not null,
  description text not null,
  starts_at timestamptz not null,
  duration_minutes integer not null check (duration_minutes > 0),
  venue text not null,
  image_key text,
  capacity integer not null check (capacity > 0),
  seats_remaining integer not null check (seats_remaining between 0 and capacity),
  featured boolean not null default false,
  published boolean not null default false
);

create index events_published_starts_at_idx on public.events (starts_at) where published;

create table public.workshop_bookings (
  event_id text not null references public.events (id),
  request_id uuid not null,
  attendee_email text not null check (char_length(attendee_email) between 3 and 254),
  booked_at timestamptz not null default now(),
  primary key (event_id, request_id)
);

alter table public.events enable row level security;
alter table public.workshop_bookings enable row level security;

revoke all on table public.events, public.workshop_bookings from public, anon, authenticated, service_role;
grant select on table public.events to anon, authenticated, service_role;
grant update (seats_remaining) on table public.events to service_role;
grant select, insert on table public.workshop_bookings to service_role;

create policy "Read published workshops"
  on public.events for select to anon, authenticated using (published);

create function public.book_workshop(p_event_id text, p_request_id uuid, p_email text)
returns table (status text, seats_remaining integer)
language plpgsql
security invoker
set search_path = ''
as $$
declare
  workshop public.events%rowtype;
  normalized_email text := lower(trim(p_email));
begin
  if p_request_id is null or normalized_email is null or char_length(normalized_email) > 254
      or normalized_email !~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$' then
    raise exception 'Invalid booking details' using errcode = '22023';
  end if;

  -- Serialize requests for this event before reading or spending its inventory.
  select e.* into workshop
    from public.events e
    where e.id = p_event_id and e.published
    for update;

  if not found then
    return query select 'missing'::text, null::integer;
    return;
  end if;

  -- A repeat request can recover a lost response, even if it took the last seat.
  if exists (
    select 1 from public.workshop_bookings b
    where b.event_id = p_event_id and b.request_id = p_request_id
  ) then
    return query select 'booked'::text, workshop.seats_remaining;
    return;
  end if;

  if workshop.starts_at <= clock_timestamp() then
    return query select 'closed'::text, workshop.seats_remaining;
    return;
  end if;

  if workshop.seats_remaining = 0 then
    return query select 'sold_out'::text, 0;
    return;
  end if;

  update public.events e set seats_remaining = e.seats_remaining - 1
    where e.id = p_event_id returning e.seats_remaining into workshop.seats_remaining;
  insert into public.workshop_bookings (event_id, request_id, attendee_email)
    values (p_event_id, p_request_id, normalized_email);

  return query select 'booked'::text, workshop.seats_remaining;
end;
$$;

revoke all on function public.book_workshop(text, uuid, text) from public, anon, authenticated, service_role;
grant execute on function public.book_workshop(text, uuid, text) to service_role;
