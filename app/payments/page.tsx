'use client';

import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/dashboard-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus, Search } from 'lucide-react';
import Link from 'next/link';
import { toast } from 'sonner';

interface Payment {
  id: string;
  amount: number;
  paymentMethod: string;
  createdAt: string;
  member: {
    firstName: string;
    lastName: string;
    phone: string;
  };
}

export default function PaymentsPage() {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchPayments();
  }, []);

  const fetchPayments = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        window.location.href = '/login';
        return;
      }

      const res = await fetch('/api/payments', {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) throw new Error('Failed to fetch payments');

      const result = await res.json();
      setPayments(result.data || []);
    } catch (error) {
      console.error('[v0] Fetch payments error:', error);
      toast.error('Failed to load payments');
    } finally {
      setLoading(false);
    }
  };

  const filteredPayments = payments.filter(
    (p) =>
      p.member.firstName.toLowerCase().includes(search.toLowerCase()) ||
      p.member.lastName.toLowerCase().includes(search.toLowerCase()) ||
      p.member.phone.includes(search)
  );

  const totalAmount = filteredPayments.reduce((sum, p) => sum + p.amount, 0);

  return (
    <DashboardLayout>
      <div className="p-4">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-foreground mb-4">Payments</h1>

          <div className="flex gap-2 mb-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search by name or phone"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9"
              />
            </div>
            <Link href="/members">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                <Plus className="h-4 w-4 mr-1" />
                Add
              </Button>
            </Link>
          </div>
        </div>

        {filteredPayments.length > 0 && (
          <div className="bg-card border border-primary/30 rounded-lg p-4 mb-4">
            <p className="text-sm text-muted-foreground mb-1">Total Amount</p>
            <p className="text-2xl font-bold text-primary">₹{totalAmount.toLocaleString()}</p>
          </div>
        )}

        {loading ? (
          <div className="text-center text-muted-foreground py-8">Loading payments...</div>
        ) : filteredPayments.length === 0 ? (
          <div className="text-center text-muted-foreground py-8">
            {search ? 'No payments found' : 'No payments recorded yet'}
          </div>
        ) : (
          <div className="space-y-3">
            {filteredPayments.map((payment) => (
              <div
                key={payment.id}
                className="bg-card border border-border rounded-lg p-3 hover:border-primary transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className="font-medium text-foreground">
                      {payment.member.firstName} {payment.member.lastName}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {payment.paymentMethod} •{' '}
                      {new Date(payment.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="ml-2 text-right">
                    <p className="font-semibold text-primary">₹{payment.amount}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
