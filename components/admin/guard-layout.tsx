"use client";

import { useAuth } from '@/lib/auth';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { SidebarProvider, SidebarInset, SidebarTrigger } from '@/components/ui/sidebar';
import AdminSidebar from './sidebar';
import AdminHeader from './header';

interface AdminGuardLayoutProps {
  children: React.ReactNode;
}

export default function AdminGuardLayout({ children }: AdminGuardLayoutProps) {
  const { user, isLoading } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (isMounted && !isLoading && !user && pathname !== '/admin/login') {
      router.push('/admin/login');
    }
  }, [user, isLoading, pathname, router, isMounted]);

  if (!isMounted || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="flex flex-col items-center space-y-4">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-600"></div>
          <p className="text-sm text-gray-600 dark:text-gray-400">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user && pathname !== '/admin/login') {
    return null;
  }

  // If user is on login page, don't show sidebar layout
  if (pathname === '/admin/login') {
    return <>{children}</>;
  }

  return (
    <SidebarProvider defaultOpen={true}>
      <AdminSidebar />
      <SidebarInset>
      <header className="fixed left-0 right-0 z-50 h-16 flex items-center gap-2 border-b px-4 bg-white dark:bg-gray-900 shadow">
          <div className="flex-1">
            <AdminHeader />
          </div>
        </header>
        <div className="flex flex-1 flex-col gap-4 p-4 bg-gray-50 dark:bg-gray-900">
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
