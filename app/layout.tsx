import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Scrybit Waiver Module Prototype',
  description: 'High-fidelity prototype for the Admin-Controlled, Auditable Subscription Fee Waiver Module.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
