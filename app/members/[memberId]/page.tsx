'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { DashboardLayout } from '@/components/dashboard-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ChevronLeft, Plus, Check } from 'lucide-react';
import Link from 'next/link';
import { toast } from 'sonner';

interface Member {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  email?: string;
  memberships?: Array<{
    id: string;
    plan: { name: string; price: number };
    expiryDate: string;
  }>;
  payments?: Array<{ id: string; amount: number; createdAt: string }>;
}

export default function MemberDetailPage() {
  const params = useParams();
  const memberId = params.memberId as string;
  const [member, setMember] = useState<Member | null>(null);
  const [loading, setLoading] = useState(true);
  const [paymentAmount, setPaymentAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('CASH');
  const [recordingPayment, setRecordingPayment] = useState(false);

  useEffect(() => {
    fetchMember();
  }, [memberId]);

  const fetchMember = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`/api/members/${memberId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) throw new Error('Failed to fetch member');

      const result = await res.json();
      setMember(result.data);
    } catch (error) {
      console.error('[v0] Fetch member error:', error);
      toast.error('Failed to load member');
    } finally {
      setLoading(false);
    }
  };

  const handleRecordPayment = async () => {
    if (!paymentAmount || isNaN(Number(paymentAmount))) {
      toast.error('Please enter a valid amount');
      return;
    }

    setRecordingPayment(true);

    try {
      const token = localStorage.getItem('token');
      const res = await fetch('/api/payments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          memberId,
          amount: Number(paymentAmount),
          paymentMethod,
        }),
      });

      if (!res.ok) throw new Error('Failed to record payment');

      toast.success('Payment recorded');
      setPaymentAmount('');
      fetchMember();
    } catch (error) {
      console.error('[v0] Record payment error:', error);
      toast.error('Failed to record payment');
    } finally {
      setRecordingPayment(false);
    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="p-4 text-center text-muted-foreground">Loading...</div>
      </DashboardLayout>
    );
  }

  if (!member) {
    return (
      <DashboardLayout>
        <div className="p-4 text-center text-muted-foreground">Member not found</div>
      </DashboardLayout>
    );
  }

  const membership = member.memberships?.[0];
  const isExpired = membership ? new Date(membership.expiryDate) < new Date() : false;

  return (
    <DashboardLayout>
      <div className="p-4">
        <div className="flex items-center gap-3 mb-6">
          <Link href="/members">
            <Button variant="ghost" size="sm" className="px-2">
              <ChevronLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-foreground">
              {member.firstName} {member.lastName}
            </h1>
            <p className="text-sm text-muted-foreground">{member.phone}</p>
          </div>
        </div>

        {membership && (
          <div
            className={`bg-card border border-border rounded-lg p-4 mb-4 ${
              isExpired ? 'border-red-500/30' : 'border-green-500/30'
            }`}
          >
            <p className="text-xs text-muted-foreground mb-1">Membership Status</p>
            <p className="font-semibold text-foreground">{membership.plan.name}</p>
            <p className={`text-xs mt-2 ${isExpired ? 'text-red-400' : 'text-green-400'}`}>
              Expires: {new Date(membership.expiryDate).toLocaleDateString()}
            </p>
          </div>
        )}

        <div className="bg-card border border-border rounded-lg p-4 mb-4">
          <h2 className="font-semibold text-foreground mb-3">Record Payment</h2>
          <div className="space-y-3">
            <div>
              <label className="text-sm text-muted-foreground mb-1 block">Amount</label>
              <Input
                type="number"
                value={paymentAmount}
                onChange={(e) => setPaymentAmount(e.target.value)}
                placeholder="0"
                disabled={recordingPayment}
              />
            </div>
            <div>
              <label className="text-sm text-muted-foreground mb-1 block">Method</label>
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                disabled={recordingPayment}
                className="w-full bg-input border border-border rounded p-2 text-foreground text-sm"
              >
                <option value="CASH">Cash</option>
                <option value="UPI">UPI</option>
                <option value="CARD">Card</option>
              </select>
            </div>
            <Button
              onClick={handleRecordPayment}
              disabled={recordingPayment || !paymentAmount}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              {recordingPayment ? 'Recording...' : 'Record Payment'}
            </Button>
          </div>
        </div>

        {member.payments && member.payments.length > 0 && (
          <div>
            <h2 className="font-semibold text-foreground mb-3">Recent Payments</h2>
            <div className="space-y-2">
              {member.payments.slice(0, 5).map((payment) => (
                <div
                  key={payment.id}
                  className="bg-card border border-border rounded-lg p-3 flex items-center justify-between"
                >
                  <div>
                    <p className="text-sm text-muted-foreground">
                      {new Date(payment.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <p className="font-semibold text-primary">₹{payment.amount}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
