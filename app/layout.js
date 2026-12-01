import './style.css';

export const metadata = {
  title: 'Fieldwork | Book a workshop',
  description: 'Find hands-on workshops, see which sessions have room, and book a seat.',
  openGraph: {
    title: 'Fieldwork | Book a workshop',
    description: 'Hands-on workshops in ceramics, printmaking, photography, and woodworking.',
  },
};

const themeScript = `try {
  document.documentElement.dataset.theme = localStorage.getItem('fieldwork.theme') === 'dark' ? 'dark' : 'light';
} catch {}`;

export default function Layout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>{children}</body>
    </html>
  );
}
