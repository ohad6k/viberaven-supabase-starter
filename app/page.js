import { Catalog } from './catalog';
import { database, databaseMode } from '../lib/database';
import { demoEvents } from '../lib/events';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const mode = databaseMode();
  if (mode === 'demo') return <Catalog events={demoEvents()} mode={mode} />;
  if (mode === 'incomplete') return <Catalog events={[]} mode={mode} />;

  try {
    const db = database(process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY);
    const { data, error } = await db.from('events')
      .select('id,title,category,description,starts_at,duration_minutes,venue,image_key,seats_remaining,featured')
      .gte('starts_at', new Date().toISOString())
      .order('starts_at');
    if (!error) return <Catalog events={data} mode={mode} />;
    console.error('Workshop catalog query failed', error.code);
  } catch {
    console.error('Workshop catalog request failed');
  }
  return <Catalog events={[]} mode="unavailable" />;
}
