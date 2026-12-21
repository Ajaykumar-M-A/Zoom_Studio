create table public.request_limits (
  key text primary key,
  hits integer not null,
  expires_at timestamptz not null
);
alter table public.request_limits enable row level security;
revoke all on public.request_limits from public,anon,authenticated;
grant all on public.request_limits to service_role;
create function public.take_attempt(identity_hash text, max_hits integer)
returns boolean language plpgsql set search_path='' as $$
declare used integer;
begin
  delete from public.request_limits where expires_at < now();
  insert into public.request_limits as r values(identity_hash,1,now()+interval '15 minutes')
    on conflict(key) do update set hits=r.hits+1 returning hits into used;
  return used <= max_hits;
end;
$$;
revoke all on function public.take_attempt(text,integer) from public,anon,authenticated;
grant execute on function public.take_attempt(text,integer) to service_role;

create function public.reorder_items(kind text, ids uuid[])
returns void language plpgsql set search_path='' as $$
begin
  if kind='photos' then
    update public.photos p set sort_order=t.n
    from unnest(ids) with ordinality as t(id,n) where p.id=t.id;
  elsif kind='categories' then
    update public.categories c set sort_order=t.n
    from unnest(ids) with ordinality as t(id,n) where c.id=t.id;
  end if;
end;
$$;
revoke all on function public.reorder_items(text,uuid[]) from public,anon;
grant execute on function public.reorder_items(text,uuid[]) to authenticated,service_role;
