import prisma from '@/lib/prisma';

export class AttendanceService {
  static async logAttendance(identifier: string) {
    // Try finding member by ID or Phone
    const member = await prisma.member.findFirst({
      where: {
        OR: [
          { id: identifier },
          { phone: identifier },
        ],
      },
    });

    if (!member) {
      throw new Error('Member not found');
    }

    return prisma.attendanceLog.create({
      data: {
        memberId: member.id,
        checkedInAt: new Date(),
      },
    });
  }

  static async getMemberAttendance(memberId: string, days = 30) {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    return prisma.attendanceLog.findMany({
      where: {
        memberId,
        checkedInAt: {
          gte: startDate,
        },
      },
      orderBy: { checkedInAt: 'desc' },
    });
  }

  static async getGymAttendanceToday() {
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);

    return prisma.attendanceLog.findMany({
      where: {
        checkedInAt: {
          gte: startOfDay,
          lte: endOfDay,
        },
      },
      include: {
        member: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
          },
        },
      },
      orderBy: { checkedInAt: 'desc' },
    });
  }

  static async getTodayAttendanceCount() {
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);

    return prisma.attendanceLog.count({
      where: {
        checkedInAt: {
          gte: startOfDay,
          lte: endOfDay,
        },
      },
    });
  }

  static async getAttendanceStats(days = 30) {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const logs = await prisma.attendanceLog.findMany({
      where: {
        checkedInAt: {
          gte: startDate,
        },
      },
      select: {
        memberId: true,
      },
    });

    const uniqueMembers = new Set(logs.map((log) => log.memberId)).size;

    return {
      totalCheckins: logs.length,
      uniqueMembers,
      period: days,
    };
  }

  static async hasMemberCheckedInToday(memberId: string) {
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);

    const checkin = await prisma.attendanceLog.findFirst({
      where: {
        memberId,
        checkedInAt: {
          gte: startOfDay,
          lte: endOfDay,
        },
      },
    });

    return !!checkin;
  }
}
