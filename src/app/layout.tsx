import type { Metadata } from 'next';
import './globals.css';
import Sidebar from '@/components/Sidebar';
import Footer from '@/components/Footer';
import { SITE } from '@/data/site';

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: 'Robert Samples',
    template: '%s — Robert Samples',
  },
  description:
    'Robert Samples, Technical Director of Mass Spectrometry at the Center for Mass Spectrometry, Smith College.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="mx-auto max-w-5xl px-6">
          <div className="flex flex-col gap-8 pt-8 md:flex-row md:gap-12 md:pt-12">
            <Sidebar />
            <main className="min-w-0 flex-1">{children}</main>
          </div>
          <Footer />
        </div>
      </body>
    </html>
  );
}
