# BulkShare wallet top-up backend

The production Supabase project has the `wallet_transactions` table and `wallet-topup` Edge Function deployed.

## Edge Function

POST `/functions/v1/wallet-topup` with the signed-in user's Supabase access token.

Initialize:
```json
{"action":"initialize","amount":2500}
```
Returns `authorizationUrl`, `reference`, `amount`, and `currency`. Open the authorization URL in the system browser.

Verify after Paystack redirects:
```json
{"action":"verify","reference":"PAYSTACK_REFERENCE"}
```
Only the server verifies Paystack's transaction, checks the amount/currency/user metadata, and calls the service-role-only `credit_wallet_topup` RPC. The RPC uses the unique Paystack reference and a single database transaction so retries cannot double-credit the wallet.

## Required Supabase secret

Set `PAYSTACK_SECRET_KEY` in Supabase Edge Function secrets. Optionally set `PAYSTACK_WALLET_CALLBACK_URL` to a deep link or universal link that returns users to the app. Never put the Paystack secret in the mobile app or GitHub.

## Client integration still required

The app currently has no Supabase client/auth provider in `bulk1/src`, and its profile tab is a placeholder. The wallet route and home/profile navigation must be connected to the app's actual auth session before a user-facing top-up can be tested. Use the Supabase session access token as the Edge Function Authorization bearer token, and query `wallet_accounts` and `wallet_transactions` for the authenticated user.
