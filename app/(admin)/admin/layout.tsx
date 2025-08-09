"use client";

import { AdminThemeProvider } from '@/lib/theme';
import GuardLayout from '@/components/admin/guard-layout';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AdminThemeProvider>
      <GuardLayout>
        {children}
      </GuardLayout>
    </AdminThemeProvider>
  );
}
