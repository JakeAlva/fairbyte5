
import './globals.css';
import { Inter } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'FairByte — Budget‑Friendly Web & App Development',
  description: 'Modern Next.js websites at fair prices. Fast, secure, and SEO‑ready.',
  metadataBase: new URL('https://fairbyte.example.com'),
  openGraph: {
    title: 'FairByte — Budget‑Friendly Web & App Development',
    description: 'Modern Next.js websites at fair prices. Fast, secure, and SEO‑ready.',
    images: ['/logo.png'],
  },
  twitter: { card: 'summary_large_image' }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
