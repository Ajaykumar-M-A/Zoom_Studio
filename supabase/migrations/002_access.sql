alter table public.admins enable row level security;
alter table public.categories enable row level security;
alter table public.photos enable row level security;
alter table public.settings enable row level security;
alter table public.messages enable row level security;

create function public.is_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.admins a join auth.users u on u.id=a.user_id
    where a.user_id=auth.uid() and lower(auth.jwt()->>'email')=a.email
    and lower(u.email)=a.email and u.email_confirmed_at is not null
  );
$$;
revoke all on function public.is_admin() from public,anon;
grant execute on function public.is_admin() to authenticated;

revoke all on public.photos,public.categories,public.settings,public.messages,public.admins
  from public,anon,authenticated;
grant all on public.photos,public.categories,public.settings,public.messages,public.admins to service_role;
grant select on public.categories,public.settings to anon,authenticated;
grant select(id,title,caption,alt_text,category_id,tags,public_path,width,height,blur_data_url,
 sort_order,featured,is_hero,published,watermark_enabled,created_at) on public.photos to anon,authenticated;
grant insert,update,delete on public.photos to authenticated;
grant select,insert,update,delete on public.categories,public.settings,public.messages
  to authenticated;
grant select on public.admins to authenticated;

create policy published on public.photos for select using (published);
create policy all_categories on public.categories for select using(true);
create policy site_copy on public.settings for select using(true);
create policy staff_list on public.admins for select to authenticated using ((select public.is_admin()));
create policy manage_photos on public.photos to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));
create policy manage_categories on public.categories to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));
create policy manage_settings on public.settings to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));
create policy manage_messages on public.messages to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));

-- Object mutations and all master reads go through authenticated server handlers.
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values
 ('masters','masters',false,31457280,array['image/jpeg','image/png','image/webp']),
 ('public-photos','public-photos',true,31457280,array['image/webp'])
on conflict(id) do update set public=excluded.public,
 file_size_limit=excluded.file_size_limit,allowed_mime_types=excluded.allowed_mime_types;
