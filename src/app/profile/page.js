'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAppDispatch, useAppSelector } from '@/store';
import { logout, selectAuth } from '@/store/slices/authSlice';
import {
  setLoading,
  setError,
  setProfile,
  updateProfileField,
  selectProfile,
  selectProfileLoading,
} from '@/store/slices/userProfileSlice';
import { api } from '@/lib/api';
import Container from '@/components/layouts/Container';
import Button from '@/components/ui/Button';

export default function ProfilePage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const auth = useAppSelector(selectAuth);
  const profile = useAppSelector(selectProfile);
  const loading = useAppSelector(selectProfileLoading);

  const [formData, setFormData] = useState({
    first_name: '',
    middle_name: '',
    last_name: '',
    email: '',
    bio: '',
    gender: '',
    date_of_birth: '',
    location: '',
    profile_pic_url: '',
  });
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    if (!auth.isAuthenticated) {
      router.push('/login');
      return;
    }

    loadProfile();
  }, [auth.isAuthenticated, auth.userId, router]);

  const loadProfile = async () => {
    if (!auth.userId) return;

    dispatch(setLoading(true));
    try {
      const response = await api.getUserProfile(auth.userId);
      if (response.statusCode === 200) {
        const profileData = response.data;
        setFormData({
          first_name: profileData.first_name || '',
          middle_name: profileData.middle_name || '',
          last_name: profileData.last_name || '',
          email: profileData.email || '',
          bio: profileData.bio || '',
          gender: profileData.gender || '',
          date_of_birth: profileData.date_of_birth || '',
          location: profileData.location || '',
          profile_pic_url: profileData.profile_pic_url || '',
        });
        dispatch(setProfile(profileData));
      }
    } catch (error) {
      dispatch(setError('Failed to load profile'));
    }
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    dispatch(updateProfileField({ field, value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.first_name.trim()) {
      newErrors.first_name = 'First name is required';
    }

    if (formData.date_of_birth) {
      const birthDate = new Date(formData.date_of_birth);
      const today = new Date();
      if (birthDate > today) {
        newErrors.date_of_birth = 'Date of birth cannot be in the future';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    dispatch(setLoading(true));
    setSuccessMessage('');
    dispatch(setError(null));

    try {
      const response = await api.updateUserProfile(auth.userId, {
        ...formData,
        user_id: auth.userId,
      });

      if (response.statusCode === 200) {
        dispatch(setProfile(response.data));
        // Redirect to home page after successful save
        router.push('/home');
      } else {
        dispatch(setError('Failed to update profile'));
      }
    } catch (error) {
      dispatch(setError('Something went wrong. Please try again.'));
    }
  };

  const handleProfilePhotoUpdate = async (url) => {
    if (!url.trim()) {
      dispatch(setError('Please enter a valid URL'));
      return;
    }

    dispatch(setLoading(true));
    try {
      const response = await api.updateProfilePhoto(auth.userId, url);
      if (response.statusCode === 200) {
        handleChange('profile_pic_url', url);
        setSuccessMessage('Profile photo updated successfully!');
        setTimeout(() => setSuccessMessage(''), 3000);
      }
    } catch (error) {
      dispatch(setError('Failed to update profile photo'));
    }
  };

  const handleProfilePhotoDelete = async () => {
    dispatch(setLoading(true));
    try {
      const response = await api.deleteProfilePhoto(auth.userId);
      if (response.statusCode === 200) {
        handleChange('profile_pic_url', '');
        setSuccessMessage('Profile photo deleted successfully!');
        setTimeout(() => setSuccessMessage(''), 3000);
      }
    } catch (error) {
      dispatch(setError('Failed to delete profile photo'));
    }
  };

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

  if (!auth.isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-white py-12">
      <Container className="max-w-4xl">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Profile</h1>
            <Button variant="secondary" onClick={handleLogout}>
              Logout
            </Button>
          </div>

          {successMessage && (
            <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-md">
              <p className="text-sm text-green-600">{successMessage}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Profile Photo Section */}
            <div className="border-b border-gray-200 pb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Profile Photo</h2>
              
              {formData.profile_pic_url && (
                <div className="mb-4">
                  <img
                    src={formData.profile_pic_url}
                    alt="Profile"
                    className="w-32 h-32 rounded-full object-cover border-2 border-gray-300"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/128';
                    }}
                  />
                </div>
              )}

              <div className="flex gap-3">
                <input
                  type="url"
                  value={formData.profile_pic_url}
                  onChange={(e) => handleChange('profile_pic_url', e.target.value)}
                  placeholder="Enter image URL"
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#c14646] focus:border-[#c14646] outline-none"
                />
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => handleProfilePhotoUpdate(formData.profile_pic_url)}
                  disabled={loading}
                >
                  Update
                </Button>
                {formData.profile_pic_url && (
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={handleProfilePhotoDelete}
                    disabled={loading}
                  >
                    Delete
                  </Button>
                )}
              </div>
            </div>

            {/* Personal Information */}
            <div className="border-b border-gray-200 pb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Personal Information</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="first_name" className="block text-sm font-medium text-gray-700 mb-2">
                    First Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="first_name"
                    type="text"
                    value={formData.first_name}
                    onChange={(e) => handleChange('first_name', e.target.value)}
                    className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#c14646] focus:border-[#c14646] outline-none ${
                      errors.first_name ? 'border-red-300' : 'border-gray-300'
                    }`}
                    required
                  />
                  {errors.first_name && (
                    <p className="mt-1 text-sm text-red-600">{errors.first_name}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="middle_name" className="block text-sm font-medium text-gray-700 mb-2">
                    Middle Name
                  </label>
                  <input
                    id="middle_name"
                    type="text"
                    value={formData.middle_name}
                    onChange={(e) => handleChange('middle_name', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#c14646] focus:border-[#c14646] outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="last_name" className="block text-sm font-medium text-gray-700 mb-2">
                    Last Name
                  </label>
                  <input
                    id="last_name"
                    type="text"
                    value={formData.last_name}
                    onChange={(e) => handleChange('last_name', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#c14646] focus:border-[#c14646] outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="your.email@example.com"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#c14646] focus:border-[#c14646] outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="gender" className="block text-sm font-medium text-gray-700 mb-2">
                    Gender
                  </label>
                  <select
                    id="gender"
                    value={formData.gender}
                    onChange={(e) => handleChange('gender', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#c14646] focus:border-[#c14646] outline-none"
                  >
                    <option value="">Select Gender</option>
                    <option value="MALE">Male</option>
                    <option value="FEMALE">Female</option>
                    <option value="OTHER">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="date_of_birth" className="block text-sm font-medium text-gray-700 mb-2">
                    Date of Birth
                  </label>
                  <input
                    id="date_of_birth"
                    type="date"
                    value={formData.date_of_birth}
                    onChange={(e) => handleChange('date_of_birth', e.target.value)}
                    className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#c14646] focus:border-[#c14646] outline-none ${
                      errors.date_of_birth ? 'border-red-300' : 'border-gray-300'
                    }`}
                  />
                  {errors.date_of_birth && (
                    <p className="mt-1 text-sm text-red-600">{errors.date_of_birth}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-2">
                    Location
                  </label>
                  <input
                    id="location"
                    type="text"
                    value={formData.location}
                    onChange={(e) => handleChange('location', e.target.value)}
                    placeholder="City, Country"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#c14646] focus:border-[#c14646] outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Bio Section */}
            <div className="border-b border-gray-200 pb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Bio</h2>
              <textarea
                id="bio"
                value={formData.bio}
                onChange={(e) => handleChange('bio', e.target.value)}
                rows={4}
                placeholder="Tell us about yourself..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#c14646] focus:border-[#c14646] outline-none"
              />
            </div>

            {/* Verification Status */}
            {profile.verification_status && (
              <div className="pb-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Verification Status</h2>
                <div className="inline-flex items-center px-4 py-2 rounded-lg bg-gray-100">
                  <span className="text-sm font-medium text-gray-700 capitalize">
                    {profile.verification_status.replace('_', ' ').toLowerCase()}
                  </span>
                </div>
              </div>
            )}

            {/* Submit Button */}
            <div className="flex justify-end gap-3 pt-6">
              <Button
                type="button"
                variant="secondary"
                onClick={() => router.push('/')}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={loading}>
                {loading ? 'Saving...' : 'Save Profile'}
              </Button>
            </div>
          </form>
        </div>
      </Container>
    </div>
  );
}

