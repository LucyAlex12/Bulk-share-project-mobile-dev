type VercelRequest = { method?: string; query?: Record<string, string | string[] | undefined> };
type VercelResponse = { status(code: number): VercelResponse; json(body: unknown): void; setHeader(name: string, value: string): void };
export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'GET') { res.setHeader('Allow', 'GET'); return res.status(405).json({ error: 'Method not allowed' }); }
  const secret = process.env.PAYSTACK_SECRET_KEY;
  if (!secret) return res.status(503).json({ verified: false, error: 'Paystack is not configured on the server.' });
  const reference = String(req.query?.reference || '');
  if (!/^[A-Za-z0-9.=\-_]{8,100}$/.test(reference)) return res.status(400).json({ verified: false, error: 'A valid payment reference is required.' });
  try {
    const response = await fetch(`https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`, {
      headers: { Authorization: `Bearer ${secret}` }
    });
    const result = await response.json();
    if (!response.ok || !result.status || !result.data) return res.status(502).json({ verified: false, error: result.message || 'Unable to verify payment.' });
    const payment = result.data;
    const portions = Number(payment.metadata?.portions);
    const expectedAmount = portions * 16500 * 100;
    const verified = payment.status === 'success'
      && payment.currency === 'NGN'
      && Number.isInteger(portions) && portions >= 1 && portions <= 5
      && Number(payment.amount) === expectedAmount
      && payment.reference === reference;
    return res.status(200).json({
      verified,
      status: verified ? 'success' : payment.status,
      reference: payment.reference,
      amount: verified ? Number(payment.amount) / 100 : undefined,
      currency: payment.currency,
      portions: verified ? portions : undefined,
      message: verified ? 'Payment verified by Paystack.' : 'Paystack has not confirmed a matching successful payment.'
    });
  } catch {
    return res.status(502).json({ verified: false, error: 'Could not reach Paystack to verify this payment.' });
  }
}
