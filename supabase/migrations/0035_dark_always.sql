-- Wall dark mode all day, not just at night.
alter table public.wall_settings
  add column if not exists dark_always boolean not null default false;
