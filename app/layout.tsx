import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Anastasiia Shershun | Project Manager',
  description: 'Professional personal brand site for Anastasiia Shershun, an enterprise-ready Project Manager specializing in Agile and cross-functional delivery.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
