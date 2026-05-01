'use client';

import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/dashboard-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { QrCode, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';

interface AttendanceRecord {
  id: string;
  member: {
    firstName: string;
    lastName: string;
  };
  checkedInAt: string;
}

export default function AttendancePage() {
  const [memberId, setMemberId] = useState('');
  const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchTodayAttendance();
  }, []);

  const fetchTodayAttendance = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('/api/attendance?type=today', {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) throw new Error('Failed to fetch attendance');

      const result = await res.json();
      setAttendance(result.data.attendance || []);
    } catch (error) {
      console.error('[v0] Fetch attendance error:', error);
    }
  };

  const handleCheckIn = async () => {
    if (!memberId.trim()) {
      toast.error('Please enter member ID');
      return;
    }

    setLoading(true);

    try {
      const token = localStorage.getItem('token');
      const res = await fetch('/api/attendance', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ memberId }),
      });

      if (!res.ok) throw new Error('Check-in failed');

      toast.success('Member checked in');
      setMemberId('');
      fetchTodayAttendance();
    } catch (error) {
      console.error('[v0] Check-in error:', error);
      toast.error('Check-in failed. Please verify member ID.');
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleCheckIn();
    }
  };

  return (
    <DashboardLayout>
      <div className="p-4">
        <h1 className="text-2xl font-bold text-foreground mb-6">Check-in</h1>

        <div className="bg-card border border-border rounded-lg p-4 mb-6">
          <div className="flex items-center justify-center bg-secondary rounded-lg p-6 mb-4">
            <QrCode className="h-12 w-12 text-primary" />
          </div>

          <label className="block text-sm font-medium text-foreground mb-2">
            Member ID / Phone
          </label>
          <Input
            type="text"
            placeholder="Enter or scan member ID"
            value={memberId}
            onChange={(e) => setMemberId(e.target.value)}
            onKeyPress={handleKeyPress}
            autoFocus
            disabled={loading}
            className="mb-4"
          />

          <Button
            onClick={handleCheckIn}
            disabled={loading || !memberId.trim()}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            {loading ? 'Checking in...' : 'Check In'}
          </Button>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-foreground mb-3">Today's Check-ins ({attendance.length})</h2>

          {attendance.length === 0 ? (
            <div className="text-center text-muted-foreground py-8 bg-card border border-border rounded-lg">
              No check-ins yet
            </div>
          ) : (
            <div className="space-y-2">
              {attendance.map((record) => (
                <div
                  key={record.id}
                  className="bg-card border border-border rounded-lg p-3 flex items-center gap-3"
                >
                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-foreground truncate">
                      {record.member.firstName} {record.member.lastName}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(record.checkedInAt).toLocaleTimeString('en-US', {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
