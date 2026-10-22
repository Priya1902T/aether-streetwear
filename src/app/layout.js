import { Cinzel, Inter, Noto_Serif_JP } from 'next/font/google';
import './globals.css';
import AppShell from '@/components/AppShell/AppShell';

const cinzel = Cinzel({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-cinzel',
  display: 'swap',
});
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});
const notoJp = Noto_Serif_JP({
  weight: ['400', '600'],
  variable: '--font-noto-jp',
  display: 'swap',
  preload: false,
});

export const metadata = {
  title: 'KURO 黒 | Premium Streetwear',
  description: 'Wear your story. Premium streetwear for the restless.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${cinzel.variable} ${inter.variable} ${notoJp.variable}`}>
      <body suppressHydrationWarning>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
