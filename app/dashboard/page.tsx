'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { User, Calendar, Shield, LogOut } from 'lucide-react';
import toast from 'react-hot-toast';
import Navbar from '@/components/Navbar';
import ProtectedRoute from '@/components/ProtectedRoute';
import LoadingSpinner from '@/components/LoadingSpinner';

interface UserData {
  id: string;
  name: string;
  email: string;
  role: string;
  createdAt: string;
}

export default function DashboardPage() {
  const [user, setUser] = useState<UserData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await fetch('/api/user/profile',{
          method: 'GET',
          credentials: 'include',
        });
        if (!response.ok) {
          throw new Error('Failed to fetch profile');
        }
        const data = await response.json();
        setUser(data.user);
      } catch (error) {
        toast.error('Failed to load profile');
        router.push('/login');
      } finally {
        setIsLoading(false);
      }
    };

    fetchProfile();
  }, [router]);

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', {
        method: 'POST',
      });
      localStorage.removeItem('user');
      toast.success('Logged out successfully');
      router.push('/login');
    } catch (error) {
      toast.error('Logout failed');
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const getAccountAge = (createdAt: string) => {
    const created = new Date(createdAt);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - created.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  if (isLoading) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen flex items-center justify-center">
          <LoadingSpinner size="lg" />
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen">
        <Navbar />

        <div className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8 animate-fade-in">
            <h1 className="text-3xl font-bold text-text-primary">
              Welcome back, {user?.name}!
            </h1>
            <p className="text-text-secondary mt-2">
              Here&apos;s an overview of your account
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {/* Account Info Card */}
            <div className="card animate-fade-in" style={{ animationDelay: '0.1s' }}>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center">
                  <User className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-text-secondary text-sm">Name</p>
                  <p className="text-text-primary font-semibold">{user?.name}</p>
                </div>
              </div>
            </div>

            {/* Email Card */}
            <div className="card animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-secondary/20 rounded-xl flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <p className="text-text-secondary text-sm">Email</p>
                  <p className="text-text-primary font-semibold">{user?.email}</p>
                </div>
              </div>
            </div>

            {/* Role Card */}
            <div className="card animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center">
                  <Shield className="w-6 h-6 text-purple-400" />
                </div>
                <div>
                  <p className="text-text-secondary text-sm">Role</p>
                  <p className="text-text-primary font-semibold capitalize">{user?.role}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Account Details */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Account Age */}
            <div className="card animate-fade-in" style={{ animationDelay: '0.4s' }}>
              <h2 className="text-xl font-semibold text-text-primary mb-4">Account Details</h2>
              <div className="space-y-4">
                <div className="flex justify-between items-center py-3 border-b border-slate-700">
                  <span className="text-text-secondary">Member since</span>
                  <span className="text-text-primary font-medium">{user?.createdAt ? formatDate(user.createdAt) : 'N/A'}</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-slate-700">
                  <span className="text-text-secondary">Account age</span>
                  <span className="text-text-primary font-medium">
                    {user?.createdAt ? getAccountAge(user.createdAt) : 0} days
                  </span>
                </div>
                <div className="flex justify-between items-center py-3">
                  <span className="text-text-secondary">Account status</span>
                  <span className="text-green-400 font-medium">Active</span>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="card animate-fade-in" style={{ animationDelay: '0.5s' }}>
              <h2 className="text-xl font-semibold text-text-primary mb-4">Quick Actions</h2>
              <div className="space-y-3">
                <button
                  onClick={() => router.push('/profile')}
                  className="w-full p-4 bg-surface-light hover:bg-slate-600 rounded-xl text-left transition-colors"
                >
                  <p className="text-text-primary font-medium">Edit Profile</p>
                  <p className="text-text-secondary text-sm">Update your name and password</p>
                </button>

                {user?.role === 'admin' && (
                  <button
                    onClick={() => router.push('/admin')}
                    className="w-full p-4 bg-surface-light hover:bg-slate-600 rounded-xl text-left transition-colors"
                  >
                    <p className="text-text-primary font-medium">Admin Panel</p>
                    <p className="text-text-secondary text-sm">Manage users and roles</p>
                  </button>
                )}

                <button
                  onClick={handleLogout}
                  className="w-full p-4 bg-red-500/10 hover:bg-red-500/20 rounded-xl text-left transition-colors"
                >
                  <p className="text-red-400 font-medium">Logout</p>
                  <p className="text-text-secondary text-sm">Sign out of your account</p>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
