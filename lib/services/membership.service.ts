import prisma from '@/lib/prisma';
import { MembershipPlanInput } from '@/lib/validations';

export class MembershipService {
  static async createPlan(data: MembershipPlanInput) {
    return prisma.membershipPlan.create({
      data: {
        name: data.name,
        durationDays: data.durationDays,
        price: data.price,
        description: data.description || null,
      },
    });
  }

  static async updatePlan(planId: string, data: Partial<MembershipPlanInput>) {
    return prisma.membershipPlan.update({
      where: { id: planId },
      data: {
        ...(data.name && { name: data.name }),
        ...(data.durationDays && { durationDays: data.durationDays }),
        ...(data.price !== undefined && { price: data.price }),
        ...(data.description !== undefined && { description: data.description || null }),
      },
    });
  }

  static async getPlan(planId: string) {
    return prisma.membershipPlan.findUnique({
      where: { id: planId },
    });
  }

  static async listPlans() {
    return prisma.membershipPlan.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  static async addMembership(memberId: string, planId: string) {
    const plan = await prisma.membershipPlan.findUnique({
      where: { id: planId },
    });

    if (!plan) throw new Error('Plan not found');

    const expiryDate = new Date();
    expiryDate.setDate(expiryDate.getDate() + plan.durationDays);

    return prisma.membership.create({
      data: {
        memberId,
        planId,
        expiryDate,
      },
      include: { plan: true },
    });
  }

  static async getMembershipStatus(memberId: string) {
    const membership = await prisma.membership.findFirst({
      where: { memberId },
      include: { plan: true },
      orderBy: { expiryDate: 'desc' },
    });

    if (!membership) return { status: 'NO_MEMBERSHIP' };

    const now = new Date();
    if (membership.expiryDate < now) {
      return { status: 'EXPIRED', membership };
    }

    const daysLeft = Math.ceil(
      (membership.expiryDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)
    );

    return { status: 'ACTIVE', membership, daysLeft };
  }

  static async getExpiringMemberships(daysThreshold = 7) {
    const startDate = new Date();
    const endDate = new Date();
    endDate.setDate(endDate.getDate() + daysThreshold);

    return prisma.membership.findMany({
      where: {
        expiryDate: {
          gte: startDate,
          lte: endDate,
        },
      },
      include: {
        member: true,
        plan: true,
      },
    });
  }

  static async getExpiredMemberships() {
    return prisma.membership.findMany({
      where: {
        expiryDate: {
          lt: new Date(),
        },
      },
      include: {
        member: true,
        plan: true,
      },
    });
  }
}
