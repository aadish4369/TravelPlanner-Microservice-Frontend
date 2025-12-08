'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import Container from './Container';

const Footer = () => {
  const pathname = usePathname();
  
  // Hide footer on login and welcome pages
  if (pathname === '/login' || pathname === '/welcome') {
    return null;
  }

  return (
    <footer className="py-8 bg-white dark:bg-black border-t border-zinc-200 dark:border-zinc-800">
      <Container>
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <p className="text-zinc-600 dark:text-zinc-400">
              © {new Date().getFullYear()} Tranzo. All rights reserved.
            </p>
          </div>
          <div className="flex gap-6">
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:text-white transition-colors">
              Twitter
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:text-white transition-colors">
              GitHub
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:text-white transition-colors">
              LinkedIn
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
