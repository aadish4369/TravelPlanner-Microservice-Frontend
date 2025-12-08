'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAppSelector, useAppDispatch } from '@/store';
import { selectIsAuthenticated } from '@/store/slices/authSlice';
import { logout } from '@/store/slices/authSlice';
import { api } from '@/lib/api';
import { useRouter } from 'next/navigation';
import Container from './Container';
import Button from '../ui/Button';

const Header = () => {
  const pathname = usePathname();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  
  // Hide header on login and welcome pages
  if (pathname === '/login' || pathname === '/welcome') {
    return null;
  }

  const handleLogout = async () => {
    try {
      await api.logout();
      dispatch(logout());
      router.push('/login');
    } catch (error) {
      dispatch(logout());
      router.push('/login');
    }
  };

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
            {isAuthenticated ? (
              <>
                <Link href="/profile" className="text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:text-white transition-colors">
                  Profile
                </Link>
                <Button variant="secondary" onClick={handleLogout} className="!h-8 !px-4 text-sm">
                  Logout
                </Button>
              </>
            ) : (
              <Link href="/login" className="text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:text-white transition-colors">
                Login
              </Link>
            )}
          </nav>
        </div>
      </Container>
    </header>
  );
};

export default Header;
