import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export const metadata = { title: 'Connect Supabase | Fieldwork' };

export default function Setup() {
  return (
    <main className="shell setup-page">
      <Link href="/" className="button button-outline"><ArrowLeft size={16} /> Back to workshops</Link>
      <h1>Connect Supabase</h1>
      <p>Connect a database to use your own workshop catalog and keep reservations across devices.</p>
      <ol>
        <li>Open your <a href="https://supabase.com/dashboard">Supabase project</a>. Apply the files in <code>supabase/migrations</code> in order with the SQL Editor. Run <code>supabase/seed.sql</code> if you want the sample workshops.</li>
        <li>Copy the project URL and publishable key from Supabase. Get the server-only secret key from the project’s API Keys settings. Add all three to <code>.env.local</code> or your Vercel project’s environment variables.
          <pre><code>{'NEXT_PUBLIC_SUPABASE_URL=\nNEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=\nSUPABASE_SECRET_KEY='}</code></pre>
        </li>
        <li>Restart the local dev server or redeploy on Vercel to load your catalog.</li>
      </ol>
    </main>
  );
}
