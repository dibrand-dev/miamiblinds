-- Reference copy of the migration applied to project gjaeikjhsolilhjeleur (live DB is the source of truth).
alter function public.touch_updated_at() set search_path = public;
revoke execute on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated, service_role;
revoke execute on function public.rls_auto_enable() from public, anon, authenticated;
