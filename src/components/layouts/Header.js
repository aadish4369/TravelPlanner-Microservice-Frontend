import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Container from './Container';

const Header = () => {
  return (
    <header className="py-4 bg-white dark:bg-black border-b border-zinc-200 dark:border-zinc-800">
      <Container>
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center">
            <Image
              className="dark:invert"
              src="/next.svg"
              alt="Next.js logo"
              width={100}
              height={20}
              priority
            />
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:text-white transition-colors">
              Home
            </Link>
            <Link href="/about" className="text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:text-white transition-colors">
              About
            </Link>
            <Link href="/contact" className="text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:text-white transition-colors">
              Contact
            </Link>
          </nav>
        </div>
      </Container>
    </header>
  );
};

export default Header;
