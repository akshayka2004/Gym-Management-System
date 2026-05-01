import { NextRequest } from 'next/server';
import { AttendanceService } from '@/lib/services/attendance.service';
import { attendanceSchema } from '@/lib/validations';
import { ApiResponse } from '@/lib/api-response';
import { withAuth } from '@/lib/middleware';

async function getAttendance(req: NextRequest) {
  try {
    const searchParams = req.nextUrl.searchParams;
    const type = searchParams.get('type');

    if (type === 'today') {
      const attendance = await AttendanceService.getGymAttendanceToday();
      const count = await AttendanceService.getTodayAttendanceCount();
      return ApiResponse.success({ attendance, count });
    }

    if (type === 'stats') {
      const stats = await AttendanceService.getAttendanceStats();
      return ApiResponse.success(stats);
    }

    const memberId = searchParams.get('memberId');
    if (memberId) {
      const attendance = await AttendanceService.getMemberAttendance(memberId);
      return ApiResponse.success(attendance);
    }

    return ApiResponse.error('Invalid query parameters', 400);
  } catch (error) {
    console.error('[v0] Get attendance error:', error);
    return ApiResponse.error('Failed to fetch attendance', 500);
  }
}

async function logAttendanceHandler(req: NextRequest) {
  try {
    const body = await req.json();
    const { memberId } = attendanceSchema.parse(body);

    const attendance = await AttendanceService.logAttendance(memberId);
    return ApiResponse.created(attendance);
  } catch (error) {
    console.error('[v0] Log attendance error:', error);
    if (error instanceof Error && error.message.includes('validation')) {
      return ApiResponse.error('Invalid input', 400);
    }
    return ApiResponse.error('Failed to log attendance', 500);
  }
}

export const GET = withAuth(getAttendance);
export const POST = withAuth(logAttendanceHandler);
