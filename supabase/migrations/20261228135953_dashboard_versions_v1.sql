-- Version stamps for rows visible to the caller. No row contents leave the DB.
-- An update changes the tuple version even when a table has no updated_at.
create function public.dashboard_versions_v1()
returns jsonb language sql stable security invoker set search_path = ''
as $$
  select jsonb_build_object(
    'chore_logs', (select md5(coalesce(string_agg(xmin::text || ':' || ctid::text, ',' order by ctid), '')) from public.chore_logs),
    'chores', (select md5(coalesce(string_agg(xmin::text || ':' || ctid::text, ',' order by ctid), '')) from public.chores),
    'important_dates', (select md5(coalesce(string_agg(xmin::text || ':' || ctid::text, ',' order by ctid), '')) from public.important_dates),
    'wall_settings', (select md5(coalesce(string_agg(xmin::text || ':' || ctid::text, ',' order by ctid), '')) from public.wall_settings),
    'calendars', (select md5(coalesce(string_agg(xmin::text || ':' || ctid::text, ',' order by ctid), '')) from public.calendars),
    'reminders', (select md5(coalesce(string_agg(xmin::text || ':' || ctid::text, ',' order by ctid), '')) from public.reminders),
    'reward_redemptions', (select md5(coalesce(string_agg(xmin::text || ':' || ctid::text, ',' order by ctid), '')) from public.reward_redemptions),
    'meals', (select md5(coalesce(string_agg(xmin::text || ':' || ctid::text, ',' order by ctid), '')) from public.meals),
    'joke_hides', (select md5(coalesce(string_agg(xmin::text || ':' || ctid::text, ',' order by ctid), '')) from public.joke_hides),
    'ink_boards', (select md5(coalesce(string_agg(xmin::text || ':' || ctid::text, ',' order by ctid), '')) from public.ink_boards),
    'jokes', (select md5(coalesce(string_agg(xmin::text || ':' || ctid::text, ',' order by ctid), '')) from public.jokes),
    'photo_collections', (select md5(coalesce(string_agg(xmin::text || ':' || ctid::text, ',' order by ctid), '')) from public.photo_collections),
    'photo_folders', (select md5(coalesce(string_agg(xmin::text || ':' || ctid::text, ',' order by ctid), '')) from public.photo_folders),
    'grocery_items', (select md5(coalesce(string_agg(xmin::text || ':' || ctid::text, ',' order by ctid), '')) from public.grocery_items),
    'grocery_staples', (select md5(coalesce(string_agg(xmin::text || ':' || ctid::text, ',' order by ctid), '')) from public.grocery_staples),
    'meal_plans', (select md5(coalesce(string_agg(xmin::text || ':' || ctid::text, ',' order by ctid), '')) from public.meal_plans),
    'notes', (select md5(coalesce(string_agg(xmin::text || ':' || ctid::text, ',' order by ctid), '')) from public.notes),
    'pet_logs', (select md5(coalesce(string_agg(xmin::text || ':' || ctid::text, ',' order by ctid), '')) from public.pet_logs),
    'rewards', (select md5(coalesce(string_agg(xmin::text || ':' || ctid::text, ',' order by ctid), '')) from public.rewards)
  );
$$;
revoke all on function public.dashboard_versions_v1() from public, anon;
grant execute on function public.dashboard_versions_v1() to authenticated;
