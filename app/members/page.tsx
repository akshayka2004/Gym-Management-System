'use client';

import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/dashboard-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus, Search } from 'lucide-react';
import Link from 'next/link';
import { toast } from 'sonner';

interface Member {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  isActive: boolean;
  memberships?: Array<{ plan: { name: string }; expiryDate: string }>;
}

export default function MembersPage() {
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        window.location.href = '/login';
        return;
      }

      const res = await fetch('/api/members', {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) throw new Error('Failed to fetch members');

      const result = await res.json();
      setMembers(result.data || []);
    } catch (error) {
      console.error('[v0] Fetch members error:', error);
      toast.error('Failed to load members');
    } finally {
      setLoading(false);
    }
  };

  const filteredMembers = members.filter(
    (m) =>
      m.firstName.toLowerCase().includes(search.toLowerCase()) ||
      m.lastName.toLowerCase().includes(search.toLowerCase()) ||
      m.phone.includes(search)
  );

  return (
    <DashboardLayout>
      <div className="p-4">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-foreground mb-4">Members</h1>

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
            <Link href="/members/add">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                <Plus className="h-4 w-4 mr-1" />
                Add
              </Button>
            </Link>
          </div>
        </div>

        {loading ? (
          <div className="text-center text-muted-foreground py-8">Loading members...</div>
        ) : filteredMembers.length === 0 ? (
          <div className="text-center text-muted-foreground py-8">
            {search ? 'No members found' : 'No members yet. Add one to get started.'}
          </div>
        ) : (
          <div className="space-y-3">
            {filteredMembers.map((member) => {
              const membership = member.memberships?.[0];
              const isExpired = membership
                ? new Date(membership.expiryDate) < new Date()
                : false;

              return (
                <Link key={member.id} href={`/members/${member.id}`}>
                  <div className="bg-card border border-border rounded-lg p-3 hover:border-primary transition-colors cursor-pointer">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p className="font-medium text-foreground">
                          {member.firstName} {member.lastName}
                        </p>
                        <p className="text-sm text-muted-foreground">{member.phone}</p>
                        {membership && (
                          <p className={`text-xs mt-1 ${isExpired ? 'text-red-400' : 'text-primary'}`}>
                            {membership.plan.name}
                            {isExpired && ' (Expired)'}
                          </p>
                        )}
                      </div>
                      {membership && (
                        <div className="ml-2">
                          <div
                            className={`h-2 w-2 rounded-full ${
                              isExpired ? 'bg-red-500' : 'bg-green-500'
                            }`}
                          />
                        </div>
                      )}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
