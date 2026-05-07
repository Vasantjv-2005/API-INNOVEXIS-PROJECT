'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Navbar } from '@/components/navbar';
import { Sidebar } from '@/components/sidebar';
import { api } from '@/lib/api';

interface User {
  name: string;
  email: string;
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem('token');
    console.log('🔍 Dashboard token check:', token);
    if (!token) {
      console.log('❌ No token found, redirecting to login');
      router.push('/login');
      return;
    }

    // Immediately try to get user data from localStorage for instant display
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        const userData = JSON.parse(storedUser);
        console.log('⚡ Using cached user data:', userData);
        setUser(userData);
      } catch (error) {
        console.error('Failed to parse stored user data:', error);
      }
    }

    // Fetch user data from token
    const fetchUserData = async () => {
      try {
        console.log('🔍 Fetching user data from /api/auth/me...');
        // You can decode JWT to get user info or create a /api/me endpoint
        const response = await api.get<User>('/api/auth/me');
        console.log('📋 User data response:', response);
        
        if (response.success && response.data) {
          console.log('✅ User data fetched successfully:', response.data);
          setUser(response.data);
          // Also update localStorage for consistency
          localStorage.setItem('user', JSON.stringify(response.data));
        } else {
          console.log('❌ API response failed, trying localStorage fallback');
          // Fallback: get user info from localStorage (if stored during login)
          const storedUser = localStorage.getItem('user');
          if (storedUser) {
            const userData = JSON.parse(storedUser);
            console.log('✅ Using stored user data:', userData);
            setUser(userData);
          } else {
            console.log('❌ No stored user data found');
          }
        }
      } catch (error) {
        console.error('💥 Failed to fetch user data:', error);
        // Fallback to localStorage
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
          const userData = JSON.parse(storedUser);
          console.log('✅ Using stored user data as fallback:', userData);
          setUser(userData);
        } else {
          console.log('❌ No stored user data found');
        }
      } finally {
        console.log('🏁 Finished user data fetch');
        setLoading(false);
      }
    };

    fetchUserData();
  }, [router]);

  if (loading) {
    return (
      <div className="flex h-screen bg-background items-center justify-center">
        <div className="text-foreground">Loading...</div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        isAdmin={false}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Navbar */}
        <Navbar
          onMenuClick={() => setSidebarOpen(!sidebarOpen)}
          userName={user?.name || 'User'}
          userEmail={user?.email || 'user@example.com'}
        />

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto">
          <div className="relative z-10">{children}</div>
        </main>
      </div>
    </div>
  );
}
