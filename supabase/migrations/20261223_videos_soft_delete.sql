-- Reference copy of the applied migration (live DB is the source of truth).
-- Soft delete: a deleted video stays as a row so the YouTube sync does not add it back.
alter table public.videos add column deleted boolean not null default false;
