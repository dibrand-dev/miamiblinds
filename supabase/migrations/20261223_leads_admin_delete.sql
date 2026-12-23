-- Reference copy of the applied migration (live DB is the source of truth).
create policy "admins delete leads" on public.leads for delete to authenticated using (public.is_admin());
grant delete on public.leads to authenticated;
