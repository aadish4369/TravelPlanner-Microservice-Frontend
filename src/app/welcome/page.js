'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAppSelector } from '@/store';
import { selectIsAuthenticated, selectAuth } from '@/store/slices/authSlice';
import { selectProfile } from '@/store/slices/userProfileSlice';
import Button from '@/components/ui/Button';
import Container from '@/components/layouts/Container';

export default function WelcomePage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const auth = useAppSelector(selectAuth);
  const profile = useAppSelector(selectProfile);
  
  const [userName, setUserName] = useState('User');

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }

    // Get name from URL params or profile
    const nameFromUrl = searchParams.get('name');
    const nameFromProfile = profile.first_name || auth.mobileNumber || 'User';
    setUserName(nameFromUrl || nameFromProfile);
  }, [isAuthenticated, router, searchParams, profile, auth]);

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center py-12 px-4">
      <Container className="max-w-2xl w-full">
        <div className="bg-white rounded-2xl shadow-2xl p-12 text-center border border-gray-100">
          {/* Animated Welcome Icon */}
          <div className="mb-8 flex justify-center">
            <div className="relative">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center shadow-lg animate-bounce">
                <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div className="absolute -top-2 -right-2 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center animate-pulse">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
          </div>

          {/* Welcome Message */}
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4 animate-fade-in">
            Hello {userName}!
          </h1>
          
          <p className="text-xl text-gray-600 mb-8 animate-fade-in-delay">
            Your profile has been saved successfully.
          </p>

          {/* Success Details */}
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 mb-8 border border-blue-100">
            <div className="flex items-center justify-center gap-2 text-blue-700 mb-2">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="font-semibold">Profile Updated</span>
            </div>
            <p className="text-sm text-gray-600">
              All your information has been securely saved.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => router.push('/profile')}
              className="!px-8 !h-12 !text-base font-semibold"
            >
              Edit Profile
            </Button>
            <Button
              variant="secondary"
              onClick={() => router.push('/')}
              className="!px-8 !h-12 !text-base font-semibold"
            >
              Go to Home
            </Button>
          </div>

          {/* Decorative Elements */}
          <div className="mt-12 flex justify-center gap-2">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"
                style={{ animationDelay: `${i * 0.2}s` }}
              />
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}

