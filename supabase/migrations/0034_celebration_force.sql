-- Force one celebration style for one person until a set time, e.g.
--   {"member_key": "m3", "style": "showme", "until": "2026-12-06T12:00:00-07:00"}
-- After "until" the wall goes back to the random mix.
alter table public.wall_settings
  add column if not exists celebration_force jsonb;
