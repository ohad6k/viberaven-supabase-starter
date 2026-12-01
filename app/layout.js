import './style.css';

export const metadata = {
  title: 'Supabase starter | VibeRaven',
  description: 'A Next.js and Supabase starter with an advisory migration check.',
};

export default function Layout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
