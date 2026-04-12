import type {Metadata} from 'next';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import PropBot from '@/components/ai/PropBot';
import {Toaster} from '@/components/ui/toaster';

export const metadata: Metadata = {
  title: 'PropVerse AI | India\'s Smartest Real Estate Portal',
  description: 'AI-powered property search, valuation, and legal checks for a smarter real estate experience in India.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased min-h-screen bg-background" suppressHydrationWarning>
        <Navbar />
        <main>{children}</main>
        <PropBot />
        <Toaster />
      </body>
    </html>
  );
}
