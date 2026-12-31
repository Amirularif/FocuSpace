-- FocuSpace content. Run this in the Supabase dashboard: SQL Editor > New query > Run.
-- Safe to run again: it won't duplicate rows or overwrite your edits.

create table if not exists public.quotes (
  id bigint generated always as identity primary key,
  text text not null unique,
  sort_order int not null default 0
);

create table if not exists public.sounds (
  id bigint generated always as identity primary key,
  title text not null unique,
  space text not null check (space in ('auto', 'manual')),
  file_path text not null,
  sort_order int not null default 0
);

create table if not exists public.themes (
  id text primary key,
  name text not null,
  image_path text not null,
  thumb_path text not null,
  sort_order int not null default 0
);

-- Visitors can read these tables, but never change them
alter table public.quotes enable row level security;
alter table public.sounds enable row level security;
alter table public.themes enable row level security;

revoke all on public.quotes, public.sounds, public.themes from anon, authenticated;
grant select on public.quotes, public.sounds, public.themes to anon, authenticated;

drop policy if exists "Anyone can read quotes" on public.quotes;
create policy "Anyone can read quotes" on public.quotes for select to anon, authenticated using (true);
drop policy if exists "Anyone can read sounds" on public.sounds;
create policy "Anyone can read sounds" on public.sounds for select to anon, authenticated using (true);
drop policy if exists "Anyone can read themes" on public.themes;
create policy "Anyone can read themes" on public.themes for select to anon, authenticated using (true);

-- Public bucket for the audio and image files
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;

insert into public.quotes (text, sort_order) values
  ('Rome wasn’t built in a day', 1),
  ('The journey of a thousand miles begins with one step', 2),
  ('Life is what happens when you’re busy making other plans', 3),
  ('If life were predictable, it would cease to be life and be without flavor', 4),
  ('It''s fun to do the impossible', 5),
  ('You put your intention and your attention on what it is that you want to shift and change', 6),
  ('Never let the fear of striking out keep you from playing the game', 7),
  ('You define your own life. Don''t let other people write your script', 8),
  ('You are never too old to set another goal or to dream a new dream', 9),
  ('Learn as if you will live forever, live like you will die tomorrow', 10),
  ('Success is not final; failure is not fatal: It is the courage to continue that counts.', 11),
  ('If you are working on something that you really care about, you don’t have to be pushed. The vision pulls you', 12)
on conflict (text) do nothing;

insert into public.sounds (title, space, file_path, sort_order) values
  ('FocuSpace Music', 'auto', 'audio/AutoSpaceMusic.mp3', 1),
  ('Waterfall', 'manual', 'audio/waterfall.mp3', 1),
  ('Birds', 'manual', 'audio/birds.mp3', 2),
  ('October Rain', 'manual', 'audio/rain.mp3', 3),
  ('Fire place', 'manual', 'audio/fire.mp3', 4),
  ('Crickets', 'manual', 'audio/crickets.mp3', 5),
  ('Paris cafe', 'manual', 'audio/cafe.mp3', 6)
on conflict (title) do nothing;

insert into public.themes (id, name, image_path, thumb_path, sort_order) values
  ('cafe', 'Lo-fi Cafe', 'backgrounds/lofi-cafe.webp', 'backgrounds/lofi-cafe-thumb.webp', 1),
  ('desert', 'Desert', 'backgrounds/desert.webp', 'backgrounds/desert-thumb.webp', 2),
  ('azure', 'Azure', 'backgrounds/azure.webp', 'backgrounds/azure-thumb.webp', 3),
  ('forest', 'Forest', 'backgrounds/forest.webp', 'backgrounds/forest-thumb.webp', 4)
on conflict (id) do nothing;
