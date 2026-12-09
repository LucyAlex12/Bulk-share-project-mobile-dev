create table if not exists public.wallet_transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  type text not null check (type in ('topup','debit','refund')),
  amount numeric(14,2) not null check (amount > 0),
  currency text not null default 'NGN' check (currency = 'NGN'),
  status text not null default 'pending' check (status in ('pending','success','failed')),
  provider text not null default 'paystack',
  provider_reference text unique,
  description text,
  created_at timestamptz not null default now(),
  completed_at timestamptz
);
create index if not exists wallet_transactions_user_created_idx on public.wallet_transactions(user_id, created_at desc);
alter table public.wallet_transactions enable row level security;
drop policy if exists "Users read own wallet transactions" on public.wallet_transactions;
create policy "Users read own wallet transactions" on public.wallet_transactions for select to authenticated using (auth.uid() = user_id);
revoke all on public.wallet_transactions from anon;
grant select on public.wallet_transactions to authenticated;
grant all on public.wallet_transactions to service_role;

create or replace function public.credit_wallet_topup(p_user_id uuid,p_amount numeric,p_reference text,p_description text default 'Wallet top-up')
returns jsonb language plpgsql security definer set search_path=public as $$
declare v_tx public.wallet_transactions; v_balance numeric; v_new boolean := false;
begin
 if p_user_id is null or p_amount <= 0 or p_reference is null or length(p_reference)<8 then raise exception 'Invalid wallet credit details'; end if;
 insert into public.wallet_transactions(user_id,type,amount,currency,status,provider,provider_reference,description,completed_at)
 values(p_user_id,'topup',p_amount,'NGN','success','paystack',p_reference,p_description,now())
 on conflict(provider_reference) do update set status='success',completed_at=now()
 where wallet_transactions.user_id=excluded.user_id and wallet_transactions.amount=excluded.amount and wallet_transactions.status='pending'
 returning * into v_tx;
 if v_tx.id is not null then v_new := true;
 else
   select * into v_tx from public.wallet_transactions where provider_reference=p_reference;
   if v_tx.id is null or v_tx.user_id<>p_user_id or v_tx.amount<>p_amount or v_tx.status<>'success' then raise exception 'Payment reference has already been used or does not match'; end if;
 end if;
 if v_new then
   insert into public.wallet_accounts(user_id,balance,currency,updated_at) values(p_user_id,p_amount,'NGN',now())
   on conflict(user_id) do update set balance=wallet_accounts.balance+excluded.balance,updated_at=now();
 end if;
 select balance into v_balance from public.wallet_accounts where user_id=p_user_id;
 return jsonb_build_object('transaction_id',v_tx.id,'balance',coalesce(v_balance,0),'credited',v_new);
end; $$;
revoke all on function public.credit_wallet_topup(uuid,numeric,text,text) from public,anon,authenticated;
grant execute on function public.credit_wallet_topup(uuid,numeric,text,text) to service_role;
