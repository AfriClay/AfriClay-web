import type { Metadata } from 'next';
import { Space_Grotesk, Inter } from 'next/font/google';
import { ColorSchemeScript, MantineProvider } from '@mantine/core';
import { theme } from '@/lib/theme';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import './globals.css';

const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-display' });
const inter = Inter({ subsets: ['latin'], variable: '--font-body' });

export const metadata: Metadata = {
  title: 'AfriClay Market — Connecting Africa to the World',
  description: 'Pan-African e-commerce marketplace connecting verified African sellers, artisans, farmers, and brands with buyers across the continent and worldwide.',
  keywords: ['AfriClay Market', 'Africlay', 'African marketplace', 'Pan-African e-commerce', 'African crafts', 'African fashion', 'African agriculture'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        <ColorSchemeScript defaultColorScheme="dark" />
      </head>
      <body>
        <MantineProvider theme={theme} defaultColorScheme="dark">
          <Navbar />
          {children}
          <Footer />
        </MantineProvider>
      </body>
    </html>
  );
}
