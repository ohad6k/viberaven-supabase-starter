import { createClient } from '@supabase/supabase-js';

export const dynamic = 'force-dynamic';

async function sampleNotes() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return { state: 'setup' };

  try {
    const db = createClient(url, key, {
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    });
    const { data, error } = await db.from('starter_notes').select('id,title,body').order('id').limit(10);
    return error ? { state: 'unavailable' } : { state: 'ready', notes: data };
  } catch {
    return { state: 'unavailable' };
  }
}

const repo = 'https://github.com/ohad6k/viberaven-supabase-starter';

export default async function Home() {
  const sample = await sampleNotes();

  return (
    <main>
      <nav><a href="https://viberaven.dev">VibeRaven</a><a href={repo}>Source on GitHub ↗</a></nav>
      <header>
        <p className="stack">Next.js + Supabase</p>
        <h1>Supabase<br />starter</h1>
        <p>Read from Supabase and get advisory feedback on migration changes in GitHub.</p>
      </header>
      <div className="panels">
        <section aria-labelledby="notes">
          <h2 id="notes">Sample notes</h2>
          {sample.state === 'setup' && <p>Add the Supabase URL and publishable key, then apply the starter migration.</p>}
          {sample.state === 'unavailable' && <p>Could not read sample notes. Check your Supabase settings and migration.</p>}
          {sample.state === 'ready' && (sample.notes.length ? <ul>{sample.notes.map(note => (
            <li key={note.id}><strong>{note.title}</strong><br />{note.body}</li>
          ))}</ul> : <p>The sample table is empty.</p>)}
          <a href={repo + '#connect-supabase'}>Connect Supabase ↗</a>
        </section>
        <section aria-labelledby="race">
          <h2 id="race">Booking race demo</h2>
          <p>Test whether two requests can take the same last seat. The fixture runs in a local database.</p>
          <pre><code>npm run demo:race</code></pre>
          <a href={repo + '#reproduce-the-demo'}>Run the demo ↗</a>
        </section>
      </div>
    </main>
  );
}
