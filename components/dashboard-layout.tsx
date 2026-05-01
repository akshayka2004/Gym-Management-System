'use client';

import { BottomNav } from './bottom-nav';

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <main className="pb-20 max-w-md mx-auto">{children}</main>
      <BottomNav />
    </div>
  );
}
