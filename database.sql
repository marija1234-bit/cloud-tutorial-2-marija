
create table public.todos (
  id         uuid primary key default gen_random_uuid(),
  text       text not null check (char_length(text) between 1 and 200),
  done       boolean not null default false,
  created_at timestamptz not null default now()
);

grant select, insert, update, delete on public.todos to anon;

alter table public.todos enable row level security;

create policy "Anyone can read todos"
  on public.todos for select to anon using (true);

create policy "Anyone can add todos"
  on public.todos for insert to anon with check (true);

create policy "Anyone can update todos"
  on public.todos for update to anon using (true) with check (true);

create policy "Anyone can delete todos"
  on public.todos for delete to anon using (true);

insert into public.todos (text)
values ('Finish Cloud Computing Tutorial 2');
