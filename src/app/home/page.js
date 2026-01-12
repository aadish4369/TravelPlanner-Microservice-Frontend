'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAppSelector } from '@/store';
import { selectIsAuthenticated, selectAuth } from '@/store/slices/authSlice';
import { selectProfile } from '@/store/slices/userProfileSlice';
import Container from '@/components/layouts/Container';
import Button from '@/components/ui/Button';

export default function HomePage() {
  const router = useRouter();
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const auth = useAppSelector(selectAuth);
  const profile = useAppSelector(selectProfile);
  
  const [userName, setUserName] = useState('User');
  const [availableTravelers, setAvailableTravelers] = useState([]);
  const [myTravelPals, setMyTravelPals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingTravelers, setLoadingTravelers] = useState(true);
  const [activeTab, setActiveTab] = useState('available'); // 'available' or 'my-pals'

  useEffect(() => {
    // Allow viewing home page without authentication
    // Users can browse but will need to login for full features

    // Get name from profile
    const name = profile.first_name || auth.mobileNumber || 'User';
    setUserName(name);

    // Load travelers and travel pals
    loadTravelers();
    loadMyTravelPals();
  }, [isAuthenticated, router, profile, auth]);

  const loadTravelers = async () => {
    setLoadingTravelers(true);
    try {
      const response = await fetch('/api/travelpals/list');
      const data = await response.json();
      if (data.success) {
        setAvailableTravelers(data.travelers || []);
      }
    } catch (error) {
      console.error('Error loading travelers:', error);
    } finally {
      setLoadingTravelers(false);
    }
  };

  const loadMyTravelPals = async () => {
    try {
      const response = await fetch('/api/travelpals/my-pals');
      const data = await response.json();
      if (data.success) {
        setMyTravelPals(data.travelPals || []);
      }
    } catch (error) {
      console.error('Error loading travel pals:', error);
    }
  };

  const handleAddTravelPal = async (travelerId) => {
    setLoading(true);
    try {
      const response = await fetch('/api/travelpals/add', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ travelerId }),
      });

      const data = await response.json();
      
      if (response.ok && data.success) {
        // Reload both lists
        await loadTravelers();
        await loadMyTravelPals();
        alert('Travel pal added successfully!');
      } else {
        alert(data.message || 'Failed to add travel pal');
      }
    } catch (error) {
      alert('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveTravelPal = async (travelerId) => {
    if (!confirm('Are you sure you want to remove this travel pal?')) {
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`/api/travelpals/remove?id=${travelerId}`, {
        method: 'DELETE',
      });

      const data = await response.json();

      if (response.ok && data.success) {
        // Reload travel pals
        await loadMyTravelPals();
        alert('Travel pal removed successfully');
      } else {
        alert(data.message || 'Failed to remove travel pal');
      }
    } catch (error) {
      alert('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const isTravelPalAdded = (travelerId) => {
    return myTravelPals.some(tp => tp.id === travelerId);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f5f0ed] via-white to-[#f0e9e3]">
      {/* Hero Banner Section - Full Width */}
      <div className="relative w-full overflow-hidden">
        {/* Banner Image */}
        <img 
          src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1600&q=80"
          alt="Travel Adventure"
          className="w-full h-[60vh] object-cover"
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
        
        {/* Content Overlay */}
        <div className="absolute inset-0 flex items-center">
          <div className="px-6 md:px-16 lg:px-24 max-w-2xl">
            {/* Greeting */}
            {isAuthenticated && (
              <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-4">
                <div className="w-8 h-8 bg-[#c14646] rounded-full flex items-center justify-center">
                  <span className="text-sm font-bold text-white">
                    {userName.charAt(0).toUpperCase()}
                  </span>
                </div>
                <span className="text-white font-medium">Hello, {userName}!</span>
              </div>
            )}
            
            {/* Main Heading */}
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-3 leading-tight">
              {isAuthenticated 
                ? 'Ready for your next adventure?'
                : 'Explore the World Together'
              }
            </h1>
            
            {/* Subtext */}
            <p className="text-white/90 text-base md:text-lg lg:text-xl mb-6">
              {isAuthenticated 
                ? 'Connect with fellow travelers and build your travel network'
                : 'Find travel companions, book trips, and create unforgettable memories'
              }
            </p>
            
            {/* Quick Stats */}
            <div className="flex gap-8">
              <div className="text-center">
                <p className="text-2xl md:text-3xl lg:text-4xl font-bold text-white">50K+</p>
                <p className="text-xs md:text-sm text-white/70">Travelers</p>
              </div>
              <div className="text-center">
                <p className="text-2xl md:text-3xl lg:text-4xl font-bold text-white">100+</p>
                <p className="text-xs md:text-sm text-white/70">Destinations</p>
              </div>
              <div className="text-center">
                <p className="text-2xl md:text-3xl lg:text-4xl font-bold text-white">4.8★</p>
                <p className="text-xs md:text-sm text-white/70">Rating</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Promo Badge */}
        <div className="absolute top-4 right-4 md:top-6 md:right-6 bg-[#c14646] text-white px-4 py-2 rounded-lg shadow-lg">
          <p className="text-xs font-semibold">NEW YEAR SPECIAL</p>
          <p className="text-lg md:text-xl font-bold">Up to ₹1000 OFF*</p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="max-w-5xl mx-auto px-4 -mt-8 relative z-10 mb-8">
        <div className="bg-white rounded-2xl shadow-xl p-4 md:py-4 md:px-6 border border-gray-100">
          <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-0">
            {/* Filters */}
            <div className="flex flex-col md:flex-row md:items-center flex-1 divide-y md:divide-y-0 md:divide-x divide-gray-200">
              {/* Location */}
              <div className="flex items-center gap-3 py-3 md:py-0 md:px-4 hover:bg-gray-50 transition-colors cursor-pointer flex-1">
                <svg className="w-5 h-5 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-gray-900">Location</p>
                  <p className="text-xs text-gray-400 truncate">Where are you going?</p>
                </div>
              </div>

              {/* Budget Range */}
              <div className="flex items-center gap-3 py-3 md:py-0 md:px-4 hover:bg-gray-50 transition-colors cursor-pointer flex-1">
                <svg className="w-5 h-5 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-gray-900">Budget Range</p>
                  <p className="text-xs text-gray-400 truncate">Add budget</p>
                </div>
              </div>

              {/* Dates */}
              <div className="flex items-center gap-3 py-3 md:py-0 md:px-4 hover:bg-gray-50 transition-colors cursor-pointer flex-1">
                <svg className="w-5 h-5 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-gray-900">Dates</p>
                  <p className="text-xs text-gray-400 truncate">Add date</p>
                </div>
              </div>

              {/* Tags */}
              <div className="flex items-center gap-3 py-3 md:py-0 md:px-4 hover:bg-gray-50 transition-colors cursor-pointer flex-1">
                <svg className="w-5 h-5 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                </svg>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-gray-900">Tags</p>
                  <p className="text-xs text-gray-400 truncate">Adventure, Luxury...</p>
                </div>
              </div>
            </div>

            {/* Search Button */}
            <div className="flex justify-center md:justify-end md:pl-4">
              <button className="w-12 h-12 flex items-center justify-center bg-[#c14646] hover:bg-[#a83838] text-white rounded-full transition-colors shadow-lg">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      <Container className="max-w-6xl pb-8">
        {/* Travel Pals Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Travel Pals</h2>
              <p className="text-gray-600">Connect with travelers from around the world</p>
            </div>
            <div className="w-12 h-12 bg-[#f0e9e3] rounded-full flex items-center justify-center">
              <svg className="w-6 h-6 text-[#c14646]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex space-x-1 mb-6 border-b border-gray-200">
            <button
              onClick={() => setActiveTab('available')}
              className={`px-6 py-3 font-medium text-sm transition-colors ${
                activeTab === 'available'
                  ? 'text-[#c14646] border-b-2 border-[#c14646]'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Available Travelers ({availableTravelers.length})
            </button>
            {isAuthenticated && (
              <button
                onClick={() => setActiveTab('my-pals')}
                className={`px-6 py-3 font-medium text-sm transition-colors ${
                  activeTab === 'my-pals'
                    ? 'text-[#c14646] border-b-2 border-[#c14646]'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                My Travel Pals ({myTravelPals.length})
              </button>
            )}
          </div>

          {/* Content */}
          {loadingTravelers ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-[#c14646]"></div>
              <p className="mt-4 text-gray-600">Loading travelers...</p>
            </div>
          ) : activeTab === 'available' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {availableTravelers.map((traveler) => {
                const isAdded = isTravelPalAdded(traveler.id);
                return (
                  <div
                    key={traveler.id}
                    className="bg-gray-50 rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-shadow"
                  >
                    <div className="flex items-start space-x-4 mb-4">
                      <img
                        src={traveler.profilePic}
                        alt={traveler.name}
                        className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-md"
                        onError={(e) => {
                          e.target.src = 'https://via.placeholder.com/64';
                        }}
                      />
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-900 text-lg">{traveler.name}</h3>
                        <p className="text-sm text-gray-600">{traveler.age} years old</p>
                        <p className="text-xs text-gray-500 mt-1">{traveler.location}</p>
                      </div>
                    </div>
                    <p className="text-sm text-gray-700 mb-4 line-clamp-2">{traveler.bio}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {traveler.interests.slice(0, 3).map((interest, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-1 text-xs bg-[#f0e9e3] text-[#c14646] rounded-full"
                        >
                          {interest}
                        </span>
                      ))}
                    </div>
                    {isAdded ? (
                      <div className="flex items-center justify-center px-4 py-2 bg-green-50 text-green-700 rounded-lg text-sm font-medium">
                        <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        Added
                      </div>
                    ) : (
                      <Button
                        onClick={() => {
                          if (!isAuthenticated) {
                            alert('Please login to add travel pals');
                            return;
                          }
                          handleAddTravelPal(traveler.id);
                        }}
                        disabled={loading || !isAuthenticated}
                        className="w-full !h-10 text-sm"
                      >
                        {loading ? 'Adding...' : 'Add as Travel Pal'}
                      </Button>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div>
              {myTravelPals.length === 0 ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                  <p className="text-gray-600 mb-4">You haven't added any travel pals yet</p>
                  <Button
                    onClick={() => setActiveTab('available')}
                    variant="secondary"
                  >
                    Browse Travelers
                  </Button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {myTravelPals.map((pal) => (
                    <div
                      key={pal.id}
                      className="bg-gradient-to-br from-[#f0e9e3] to-[#ddd1c9] rounded-xl p-6 border-2 border-[#c14646] hover:shadow-lg transition-shadow"
                    >
                      <div className="flex items-start space-x-4 mb-4">
                        <img
                          src={pal.profilePic}
                          alt={pal.name}
                          className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-md"
                          onError={(e) => {
                            e.target.src = 'https://via.placeholder.com/64';
                          }}
                        />
                        <div className="flex-1">
                          <h3 className="font-bold text-gray-900 text-lg">{pal.name}</h3>
                          <p className="text-sm text-gray-600">{pal.age} years old</p>
                          <p className="text-xs text-gray-500 mt-1">{pal.location}</p>
                        </div>
                      </div>
                      <p className="text-sm text-gray-700 mb-4 line-clamp-2">{pal.bio}</p>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {pal.interests.slice(0, 3).map((interest, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-1 text-xs bg-[#ddd1c9] text-[#a83838] rounded-full"
                          >
                            {interest}
                          </span>
                        ))}
                      </div>
                      <Button
                        variant="secondary"
                        onClick={() => handleRemoveTravelPal(pal.id)}
                        disabled={loading}
                        className="w-full !h-10 text-sm"
                      >
                        {loading ? 'Removing...' : 'Remove'}
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <button
            onClick={() => router.push('/profile')}
            className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-shadow text-left"
          >
            <div className="flex items-center space-x-3 mb-2">
              <div className="w-10 h-10 bg-[#f0e9e3] rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-[#c14646]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900">Edit Profile</h3>
            </div>
            <p className="text-sm text-gray-600">Update your personal information</p>
          </button>

          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center space-x-3 mb-2">
              <div className="w-10 h-10 bg-[#f0e9e3] rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-[#c14646]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900">Account Status</h3>
            </div>
            <p className="text-sm text-gray-600">Your account is active and verified</p>
          </div>
        </div>
      </Container>
    </div>
  );
}
