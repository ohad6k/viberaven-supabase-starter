import { database, databaseMode } from '../../../lib/database';

const eventIdPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request) {
  if (databaseMode() !== 'connected') {
    return Response.json({ status: 'unavailable' }, { status: 503 });
  }

  const input = await request.json().catch(() => null);
  const { eventId, requestId } = input ?? {};
  const email = typeof input?.email === 'string' ? input.email.trim().toLowerCase() : '';
  if (
    typeof eventId !== 'string' || eventId.length > 80 || !eventIdPattern.test(eventId)
    || typeof requestId !== 'string' || !uuidPattern.test(requestId)
    || email.length > 254 || !emailPattern.test(email)
  ) {
    return Response.json({ status: 'invalid' }, { status: 400 });
  }

  try {
    const db = database(process.env.SUPABASE_SECRET_KEY);
    const args = { p_event_id: eventId, p_request_id: requestId, p_email: email };
    let result = await db.rpc('book_workshop', args).single();
    if (result.error?.code === '40001') {
      result = await db.rpc('book_workshop', args).single();
    }
    if (!result.error && result.data) {
      const status = { booked: 200, sold_out: 409, closed: 410, missing: 404 }[result.data.status];
      if (status) return Response.json(result.data, { status });
    }
    console.error('Workshop booking RPC failed', result.error?.code ?? 'unexpected result');
  } catch {
    console.error('Workshop booking request failed');
  }

  return Response.json({ status: 'unavailable' }, { status: 503 });
}
