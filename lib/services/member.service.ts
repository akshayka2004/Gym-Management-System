import prisma from '@/lib/prisma';
import { MemberInput } from '@/lib/validations';

export class MemberService {
  static async createMember(data: MemberInput) {
    return prisma.member.create({
      data: {
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email || null,
        phone: data.phone,
        dateOfBirth: data.dateOfBirth ? new Date(data.dateOfBirth) : null,
        isActive: true,
      },
    });
  }

  static async updateMember(memberId: string, data: Partial<MemberInput>) {
    return prisma.member.update({
      where: { id: memberId },
      data: {
        ...(data.firstName && { firstName: data.firstName }),
        ...(data.lastName && { lastName: data.lastName }),
        ...(data.email !== undefined && { email: data.email || null }),
        ...(data.phone && { phone: data.phone }),
        ...(data.dateOfBirth !== undefined && { dateOfBirth: data.dateOfBirth ? new Date(data.dateOfBirth) : null }),
      },
    });
  }

  static async getMember(memberId: string) {
    return prisma.member.findUnique({
      where: { id: memberId },
      include: {
        memberships: {
          include: { plan: true },
          orderBy: { createdAt: 'desc' },
        },
        payments: {
          orderBy: { createdAt: 'desc' },
          take: 10,
        },
        attendanceLogs: {
          orderBy: { checkedInAt: 'desc' },
          take: 30,
        },
      },
    });
  }

  static async listMembers(filters?: { isActive?: boolean }) {
    return prisma.member.findMany({
      where: {
        ...(filters?.isActive !== undefined && { isActive: filters.isActive }),
      },
      include: {
        memberships: {
          include: { plan: true },
          take: 1,
          orderBy: { createdAt: 'desc' },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  static async deactivateMember(memberId: string) {
    return prisma.member.update({
      where: { id: memberId },
      data: { isActive: false },
    });
  }

  static async getActiveMembersCount() {
    return prisma.member.count({ where: { isActive: true } });
  }

  static async getMemberWithActiveMembership(memberId: string) {
    const member = await prisma.member.findUnique({
      where: { id: memberId },
      include: {
        memberships: {
          where: {
            expiryDate: {
              gt: new Date(),
            },
          },
          include: { plan: true },
          take: 1,
        },
      },
    });
    return member;
  }
}
