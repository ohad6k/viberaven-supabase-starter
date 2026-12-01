// Standalone source-check fixture. The starter app does not import this file.
export async function listBookings(supabase, page = 0) {
  const pageSize = 50;
  const first = page * pageSize;
  const last = first + pageSize - 1;
  if (!Number.isSafeInteger(page) || page < 0 || !Number.isSafeInteger(last)) {
    throw new RangeError('Expected a non-negative page number within range');
  }

  return supabase.from('bookings').select('*').order('id').range(first, last);
}
