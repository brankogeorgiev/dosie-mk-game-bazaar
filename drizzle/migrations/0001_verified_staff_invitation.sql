create table public.staff_invitations (email text primary key, role public.app_role not null, accepted_at timestamptz);
grant all on public.staff_invitations to service_role;
alter table public.staff_invitations enable row level security;
insert into public.staff_invitations(email, role) values ('bane.g2002@gmail.com', 'super_admin');
create or replace function public.accept_verified_staff_invitation() returns trigger language plpgsql security definer set search_path = public as $$
begin
 if new.email_confirmed_at is not null then
  insert into public.user_roles(user_id, role)
   select new.id, i.role from public.staff_invitations i where lower(i.email)=lower(new.email) and i.accepted_at is null
   on conflict do nothing;
  update public.staff_invitations set accepted_at=now() where lower(email)=lower(new.email) and accepted_at is null;
 end if;
 return new;
end $$;
create trigger accept_staff_invitation_on_insert after insert on auth.users for each row execute function public.accept_verified_staff_invitation();
create trigger accept_staff_invitation_on_verify after update of email_confirmed_at on auth.users for each row execute function public.accept_verified_staff_invitation();