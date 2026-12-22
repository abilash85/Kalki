import { type ReactElement } from 'react';
import { ScrollRestoration } from 'react-router';

import Seo from '@/components/Seo';
import SmoothScroll from '@/components/SmoothScroll';
import Footer from '@/layouts/parts/Footer';
import Header from '@/layouts/parts/Header';
import Website from '@/layouts/Website';

/**
 * Root layout component that wraps all pages with consistent header and footer.
 *
 * To customize the header or footer, directly edit the Header.tsx and Footer.tsx
 * files in the layouts/parts directory.
 *
 * Titles, descriptions and structured data for every page live in src/lib/seo.ts.
 */
interface RootLayoutProps {
  children: ReactElement;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <Website>
      <Seo />
      <ScrollRestoration />
      <SmoothScroll />
      <Header />
      {children}
      <Footer />
    </Website>
  );
}

