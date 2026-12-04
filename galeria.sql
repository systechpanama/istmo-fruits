-- Pegar en Supabase > SQL Editor. ANTES cambie el correo (en minúsculas) por el de su usuario administrador.
create or replace function public.es_admin() returns boolean language sql stable
as $$ select coalesce(auth.jwt() ->> 'email', '') = 'su_correo@ejemplo.com' $$;

create table public.publicaciones (
  id bigint generated always as identity primary key,
  creado timestamptz not null default now(),
  imagen text not null,
  titulo_es text not null, corta_es text not null, larga_es text not null default '',
  titulo_en text not null default '', corta_en text not null default '', larga_en text not null default '',
  titulo_fr text not null default '', corta_fr text not null default '', larga_fr text not null default '',
  publicado boolean not null default true
);
alter table public.publicaciones enable row level security;
grant select on public.publicaciones to anon, authenticated;
grant insert, update, delete on public.publicaciones to authenticated;
create policy "ver publicaciones" on public.publicaciones for select using (publicado or public.es_admin());
create policy "administrar publicaciones" on public.publicaciones for all to authenticated
  using (public.es_admin()) with check (public.es_admin());

-- Espacio para las fotos (máximo 5 MB; JPG, PNG o WEBP)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('galeria', 'galeria', true, 5242880, array['image/jpeg','image/png','image/webp']);
create policy "administrar fotos" on storage.objects for all to authenticated
  using (bucket_id = 'galeria' and public.es_admin())
  with check (bucket_id = 'galeria' and public.es_admin());
