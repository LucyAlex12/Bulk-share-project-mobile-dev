type VercelRequest = { method?: string; body?: any; headers: Record<string, string | string[] | undefined> };
type VercelResponse = { status(code: number): VercelResponse; json(body: unknown): void; setHeader(name: string, value: string): void };
export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ error: 'Method not allowed' }); }
  const secret = process.env.PAYSTACK_SECRET_KEY;
  if (!secret) return res.status(503).json({ error: 'Paystack is not configured on the server.' });
  const email = String(req.body?.email || '').trim().toLowerCase();
  const portions = Number(req.body?.portions);
  if (!/^\S+@\S+\.\S+$/.test(email) || !Number.isInteger(portions) || portions < 1 || portions > 5) {
    return res.status(400).json({ error: 'A valid email and a portion quantity from 1 to 5 are required.' });
  }
  const amount = portions * 16500 * 100; // NGN 16,500 per 10kg portion, expressed in kobo.
  const host = req.headers['x-forwarded-host'] || req.headers.host;
  const proto = req.headers['x-forwarded-proto'] || 'https';
  const baseUrl = process.env.APP_URL || (host ? `${proto}://${host}` : '');
  if (!baseUrl) return res.status(500).json({ error: 'Unable to determine the application URL.' });
  try {
    const response = await fetch('https://api.paystack.co/transaction/initialize', {
      method: 'POST',
      headers: { Authorization: `Bearer ${secret}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email,
        amount,
        currency: 'NGN',
        callback_url: `${baseUrl}/payment-success`,
        channels: ['card', 'bank', 'bank_transfer', 'ussd'],
        metadata: { product: '50kg Bag of Mama Gold Rice', portions, quantity_kg: portions * 10, source: 'BulkShare' }
      })
    });
    const result = await response.json();
    if (!response.ok || !result.status || !result.data?.authorization_url || !result.data?.reference) {
      return res.status(502).json({ error: result.message || 'Paystack could not initialize this payment.' });
    }
    return res.status(200).json({ authorizationUrl: result.data.authorization_url, reference: result.data.reference });
  } catch {
    return res.status(502).json({ error: 'Could not reach Paystack. Please try again.' });
  }
}
