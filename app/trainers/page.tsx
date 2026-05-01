'use client';

import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/dashboard-layout';
import { toast } from 'sonner';
import { User } from 'lucide-react';

interface Trainer {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  specialization: string;
  hourlyRate: number;
}

export default function TrainersPage() {
  const [trainers, setTrainers] = useState<Trainer[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTrainers = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await fetch('/api/trainers', {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!res.ok) throw new Error('Failed to fetch trainers');

        const result = await res.json();
        setTrainers(result.data || []);
      } catch (error) {
        console.error('[v0] Fetch trainers error:', error);
        toast.error('Failed to load trainers');
      } finally {
        setLoading(false);
      }
    };

    fetchTrainers();
  }, []);

  return (
    <DashboardLayout>
      <div className="p-4">
        <h1 className="text-2xl font-bold text-foreground mb-6">Trainers</h1>

        {loading ? (
          <div className="text-center text-muted-foreground py-8">Loading trainers...</div>
        ) : trainers.length === 0 ? (
          <div className="text-center text-muted-foreground py-8">No trainers found.</div>
        ) : (
          <div className="space-y-4">
            {trainers.map((trainer) => (
              <div key={trainer.id} className="bg-card border border-border rounded-lg p-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <User className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">
                      {trainer.firstName} {trainer.lastName}
                    </p>
                    <p className="text-sm text-muted-foreground">{trainer.specialization}</p>
                  </div>
                </div>
                <div className="mt-3 pt-3 border-t border-border flex justify-between text-sm">
                  <span className="text-muted-foreground">Rate: ₹{trainer.hourlyRate}/hr</span>
                  <span className="text-primary">{trainer.phone}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
