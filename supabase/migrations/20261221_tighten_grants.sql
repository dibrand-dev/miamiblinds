-- Reference copy of the migration applied to project gjaeikjhsolilhjeleur (live DB is the source of truth).
revoke all on public.leads from anon;
revoke all on public.leads from authenticated;
grant select, update on public.leads to authenticated;
revoke all on public.admin_users from anon;
revoke all on public.admin_users from authenticated;
grant select on public.admin_users to authenticated;
revoke all on public.testimonials from anon;
grant select on public.testimonials to anon;
revoke truncate, references, trigger on public.testimonials from authenticated;
revoke all on public.projects from anon;
grant select on public.projects to anon;
revoke truncate, references, trigger on public.projects from authenticated;
