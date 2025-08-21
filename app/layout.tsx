import type React from 'react';
import type { Metadata } from 'next';
import { Open_Sans, Anton } from 'next/font/google';
import './globals.css';

const openSans = Open_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-open-sans',
});

const anton = Anton({
  subsets: ['latin'],
  display: 'swap',
  weight: ['400'],
  variable: '--font-anton',
});

export const metadata: Metadata = {
  title: 'School of Destiny - The Call 2025',
  description:
    'Join us for School of Destiny 2025 - The Call, December 15th-21st, 2025',
  generator: 'v0.app',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${openSans.variable} ${anton.variable} ${openSans.className}`}
      >
        {children}
      </body>
    </html>
  );
}
