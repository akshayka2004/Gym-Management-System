'use client';

import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/dashboard-layout';
import { StatCard } from '@/components/stat-card';
import { Users, Activity, TrendingUp, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';

interface DashboardData {
  totalMembers: number;
  todayAttendance: number;
  todayPayments: number;
  expiredMembershipsCount: number;
}

export default function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          window.location.href = '/login';
          return;
        }

        const res = await fetch('/api/dashboard', {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!res.ok) throw new Error('Failed to fetch dashboard');

        const result = await res.json();
        setData(result.data);
      } catch (error) {
        console.error('[v0] Dashboard fetch error:', error);
        toast.error('Failed to load dashboard');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) {
    return (
      <DashboardLayout>
        <div className="p-4 text-center text-muted-foreground">Loading...</div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="p-4">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
          <p className="text-sm text-muted-foreground mt-1">
            {new Date().toLocaleDateString('en-US', {
              weekday: 'long',
              month: 'long',
              day: 'numeric',
            })}
          </p>
        </div>

        <div className="space-y-4">
          <StatCard
            icon={Users}
            label="Active Members"
            value={data?.totalMembers || 0}
            subtext="registered members"
          />

          <StatCard
            icon={Activity}
            label="Today's Check-ins"
            value={data?.todayAttendance || 0}
            subtext="members checked in"
          />

          <StatCard
            icon={TrendingUp}
            label="Today's Payments"
            value={`₹${data?.todayPayments || 0}`}
            subtext="total collected"
          />

          {data?.expiredMembershipsCount ? (
            <StatCard
              icon={AlertCircle}
              label="Expired Memberships"
              value={data.expiredMembershipsCount}
              subtext="require renewal"
            />
          ) : null}
        </div>

        <div className="mt-8 p-4 bg-card border border-border rounded-lg">
          <p className="text-sm text-muted-foreground">
            💡 <strong>Tip:</strong> Use the navigation at the bottom to access different modules.
            Start with Members to add new members or manage existing ones.
          </p>
        </div>
      </div>
    </DashboardLayout>
  );
}
