import { NextRequest } from 'next/server';
import { MemberService } from '@/lib/services/member.service';
import { AttendanceService } from '@/lib/services/attendance.service';
import { MembershipService } from '@/lib/services/membership.service';
import { PaymentService } from '@/lib/services/payment.service';
import { ApiResponse } from '@/lib/api-response';
import { withAuth } from '@/lib/middleware';

async function getDashboard(req: NextRequest) {
  try {
    const [activeMembersCount, todayAttendance, stats, todayPayments] = await Promise.all([
      MemberService.getActiveMembersCount(),
      AttendanceService.getTodayAttendanceCount(),
      AttendanceService.getAttendanceStats(),
      PaymentService.getDailyPayments(new Date()),
    ]);

    const expiredMemberships = await MembershipService.getExpiredMemberships();

    return ApiResponse.success({
      totalMembers: activeMembersCount,
      todayAttendance,
      attendanceStats: stats,
      todayPayments: todayPayments.total,
      expiredMembershipsCount: expiredMemberships.length,
      metrics: {
        totalCheckins: stats.totalCheckins,
        uniqueMembers: stats.uniqueMembers,
      },
    });
  } catch (error) {
    console.error('[v0] Dashboard error:', error);
    return ApiResponse.error('Failed to load dashboard', 500);
  }
}

export const GET = withAuth(getDashboard);
