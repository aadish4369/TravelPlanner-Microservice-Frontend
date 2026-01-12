'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAppSelector, useAppDispatch } from '@/store';
import { selectIsAuthenticated, selectAuth } from '@/store/slices/authSlice';
import { logout } from '@/store/slices/authSlice';
import { selectProfile } from '@/store/slices/userProfileSlice';
import { api } from '@/lib/api';
import Button from '../ui/Button';
import LoginModal from '../modals/LoginModal';

// Define scalable nav and menu item configs
const NAV_LINKS = [
  {
    label: 'Trips',
    path: '/home',
    auth: false,
  },
  {
    label: 'Book Guides',
    path: '/guides',
    auth: false,
  },
  {
    label: 'Blogs',
    path: '/blogs',
    auth: false,
  },
  {
    label: 'About',
    path: '/about',
    auth: false,
  },
  {
    label: 'FAQs',
    path: '/faqs',
    auth: false,
  },
];

const AUTH_LINKS = [
  {
    label: 'Profile',
    path: '/profile',
    mobile: true,
    desktop: false,
    auth: true,
  },
  {
    label: 'Logout',
    type: 'button',
    mobile: true,
    desktop: true,
    auth: true,
  },
  {
    label: 'Login',
    type: 'button',
    mobile: true,
    desktop: true,
    auth: false,
  },
];

const NAV_TEXT_CLASSES = 'text-lg font-semibold transition-colors'; // bigger size
const NAV_ACTIVE_CLASS = 'text-[#c14646]';
const NAV_INACTIVE_CLASS = 'text-gray-700 hover:text-[#c14646]';

const MOBILE_NAV_TEXT_CLASSES = 'px-4 py-3 rounded-md text-lg font-semibold'; // bigger size

const Navbar = () => {
  const pathname = usePathname();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const auth = useAppSelector(selectAuth);
  const profile = useAppSelector(selectProfile);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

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

  const userName = profile.first_name || auth.mobileNumber || 'User';

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="sm:px-4">
        <div className="flex justify-between items-center h-20"> {/* increased height */}
          {/* Logo (Left Side) */}
          <Link href={isAuthenticated ? '/home' : '/'} className="flex items-center">
            <span className="text-3xl font-black text-[#c14646] tracking-tight">Tranzoo</span> {/* larger font */}
          </Link>

          {/* Right Side - Navigation + User Menu */}
          <div className="flex items-center space-x-10"> {/* more spacing */}
            {/* Desktop Navigation (Large Screens) */}
            <div className="hidden md:flex items-center space-x-8">
              {NAV_LINKS.map((nav) => (
                <Link
                  key={nav.path}
                  href={nav.path}
                  className={`${NAV_TEXT_CLASSES} ${
                    pathname === nav.path ? NAV_ACTIVE_CLASS : NAV_INACTIVE_CLASS
                  }`}
                >
                  {nav.label}
                </Link>
              ))}
            </div>
            {/* User Menu Desktop */}
            <div className="flex items-center space-x-5">
              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden p-3 rounded-md text-gray-700 hover:bg-gray-100 focus:outline-none"
              >
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {isMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
              {isAuthenticated ? (
                <>
                  {/* User Info */}
                  <div className="hidden md:flex items-center space-x-4">
                    {profile.profile_pic_url ? (
                      <img
                        src={profile.profile_pic_url}
                        alt={userName}
                        className="w-12 h-12 rounded-full object-cover border-2 border-gray-200"
                        onError={(e) => {
                          e.target.src = 'https://via.placeholder.com/48';
                        }}
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-full bg-[#c14646] flex items-center justify-center">
                        <span className="text-white font-bold text-2xl">
                          {userName.charAt(0).toUpperCase()}
                        </span>
                      </div>
                    )}
                    <span className="text-lg font-semibold text-gray-800">{userName}</span>
                  </div>
                  {/* Logout Button - Desktop */}
                  <button
                    onClick={handleLogout}
                    className="hidden md:flex items-center text-lg font-semibold text-[#c14646] hover:text-[#a83838] transition-colors"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <button
                  onClick={() => setIsLoginModalOpen(true)}
                  className="hidden md:block text-lg font-semibold text-[#c14646] hover:text-[#a83838] transition-colors"
                >
                  Login
                </button>
              )}
            </div>
          </div>
        </div>
        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-100">
            <div className="flex flex-col space-y-2">
              {/* Main nav links */}
              {NAV_LINKS.map((nav) => (
                <Link
                  key={nav.path}
                  href={nav.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`${MOBILE_NAV_TEXT_CLASSES} ${
                    pathname === nav.path ? NAV_ACTIVE_CLASS : 'text-gray-700'
                  }`}
                  style={{letterSpacing: 0.5}}
                >
                  {nav.label}
                </Link>
              ))}
              {/* User Menu Links / Auth Actions */}
              {isAuthenticated ? (
                <>
                  {AUTH_LINKS.filter(link => link.auth && link.mobile && link.type !== "button").map(link => (
                    <Link
                      key={link.label}
                      href={link.path}
                      onClick={() => setIsMenuOpen(false)}
                      className={`${MOBILE_NAV_TEXT_CLASSES} ${
                        pathname === link.path ? NAV_ACTIVE_CLASS : 'text-gray-700'
                      }`}
                    >
                      {link.label}
                    </Link>
                  ))}
                  {AUTH_LINKS.filter(link => link.auth && link.mobile && link.type === "button").map(link => (
                    <button
                      key={link.label}
                      onClick={() => {
                        setIsMenuOpen(false);
                        handleLogout();
                      }}
                      className={`${MOBILE_NAV_TEXT_CLASSES} text-[#c14646] text-left`}
                    >
                      {link.label}
                    </button>
                  ))}
                </>
              ) : (
                AUTH_LINKS.filter(link => !link.auth && link.mobile && link.type === "button").map(link => (
                  <button
                    key={link.label}
                    onClick={() => {
                      setIsMenuOpen(false);
                      setIsLoginModalOpen(true);
                    }}
                    className={`${MOBILE_NAV_TEXT_CLASSES} text-[#c14646] text-left`}
                  >
                    {link.label}
                  </button>
                ))
              )}
            </div>
          </div>
        )}
      </div>

      {/* Login Modal */}
      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
      />
    </nav>
  );
};

export default Navbar;
