-- Veloura Supabase Realtime & Row Level Security (RLS) Reference Schema
-- Ready to deploy when connecting live Supabase credentials via .env

create table if not exists public.couple_rooms (
  id uuid primary key default gen_random_uuid(),
  room_code char(6) not null unique,
  host_user_id uuid not null,
  guest_user_id uuid,
  active_game_id text,
  current_turn text not null default 'host' check (current_turn in ('host', 'guest')),
  host_ready boolean not null default false,
  guest_ready boolean not null default false,
  session_state jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Private Secret Desires responses (negative responses never exposed via RLS)
create table if not exists public.desire_votes (
  id uuid primary key default gen_random_uuid(),
  room_id uuid not null references public.couple_rooms(id) on delete cascade,
  voter_user_id uuid not null,
  card_id text not null,
  vote text not null check (vote in ('yes', 'maybe', 'no')),
  created_at timestamptz not null default now(),
  unique (room_id, voter_user_id, card_id)
);

alter table public.couple_rooms enable row level security;
alter table public.desire_votes enable row level security;

-- Only participants of the room may read or update their room
create policy "room_participants_select" on public.couple_rooms
  for select using (auth.uid() = host_user_id or auth.uid() = guest_user_id);

create policy "room_participants_update" on public.couple_rooms
  for update using (auth.uid() = host_user_id or auth.uid() = guest_user_id);

-- Voters may only read their own votes directly; mutual matches are exposed via SECURITY DEFINER RPC
create policy "desire_votes_own_only" on public.desire_votes
  for all using (auth.uid() = voter_user_id);
