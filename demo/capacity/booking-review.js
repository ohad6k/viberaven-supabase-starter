// Standalone source-check fixture. The starter app does not import this file.
export async function listBookings(supabase) {
  return supabase.from('bookings').select('*').order('id').limit(20);
}
