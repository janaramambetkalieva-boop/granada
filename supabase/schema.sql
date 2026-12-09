-- Room reservations of Granada Luxury Okurcalar.
-- Run once in Supabase: SQL Editor → New query → paste → Run.
create table if not exists public.hotel_bookings (
  id                bigint generated always as identity primary key,
  reference         text        not null,
  room_id           text        not null,
  room_name         text        not null,
  check_in          date        not null,
  check_out         date        not null,
  nights            int         not null,
  adults            int         not null,
  children          int         not null default 0,
  transfer          boolean     not null default false,
  gazebo            boolean     not null default false,
  full_name         text        not null,
  email             text        not null,
  phone             text,
  notes             text,
  lang              text        not null default 'ru',
  status            text        not null default 'pending_payment'
                    check (status in ('pending_payment', 'paid')),
  amount_eur        numeric(10, 2),
  stripe_session_id text unique,
  paid_at           timestamptz,
  created_at        timestamptz not null default now()
);

create index if not exists hotel_bookings_dates_idx on public.hotel_bookings (check_in, check_out);
create index if not exists hotel_bookings_reference_idx on public.hotel_bookings (reference);

-- Only the server (secret key) can read or write; no public access.
alter table public.hotel_bookings enable row level security;
