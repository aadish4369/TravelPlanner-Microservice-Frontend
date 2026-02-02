import React from 'react';
import Navbar from './Components/navbar/Navbar';
import './globals.css';

export const metadata = {
  title: 'Tranzo UI',
  description: 'A modern Next.js application',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="light">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
