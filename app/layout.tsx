import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Selamat Hari Raya Idul Fitri 2026',
  description: 'Mohon maaf lahir dan batin - Taqabbalallahu minna wa minkum',
  keywords: 'Idul Fitri, Lebaran, 2026, 1447 H, Maaf Lahir Batin',
  authors: [{ name: 'Your Name' }],
  openGraph: {
    title: 'Selamat Hari Raya Idul Fitri 2026',
    description: 'Mohon maaf lahir dan batin',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body>
        {children}
      </body>
    </html>
  );
}