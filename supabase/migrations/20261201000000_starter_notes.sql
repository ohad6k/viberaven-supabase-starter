create table public.starter_notes (
  id integer generated always as identity primary key,
  title text not null,
  body text not null
);

alter table public.starter_notes enable row level security;
revoke all on table public.starter_notes from public, anon, authenticated;
grant select on table public.starter_notes to anon, authenticated;

create policy "Read public sample notes"
  on public.starter_notes for select to anon, authenticated using (true);

insert into public.starter_notes (title, body)
values ('Hello from Supabase', 'This row comes from the starter migration.');
