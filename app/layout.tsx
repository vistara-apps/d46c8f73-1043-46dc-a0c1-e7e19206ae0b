import type { Metadata } from 'next';
import { Providers } from './providers';
import './globals.css';

export const metadata: Metadata = {
  title: 'NicheCrate - Discover curated delights for your passions',
  description: 'Discover curated delights for your passions, delivered with surprise.',
  openGraph: {
    title: 'NicheCrate',
    description: 'Discover curated delights for your passions, delivered with surprise.',
    images: ['/og-image.png'],
  },
  other: {
    'fc:frame': 'vNext',
    'fc:frame:image': '/og-image.png',
    'fc:frame:button:1': 'Discover Boxes',
    'fc:frame:button:1:action': 'post',
    'fc:frame:post_url': '/api/frame',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
