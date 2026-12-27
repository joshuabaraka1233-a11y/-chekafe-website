import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'CHEKAFE | Japanese Dining in Nairobi',
  description: 'Discover Japanese-inspired dining at CHEKAFE, Riara Road, Victoria Square, Nairobi.',
  keywords: ['CHEKAFE', 'Japanese restaurant', 'Nairobi', 'Riara Road', 'ramen', 'sushi'],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
