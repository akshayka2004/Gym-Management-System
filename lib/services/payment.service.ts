import prisma from '@/lib/prisma';
import { PaymentInput } from '@/lib/validations';

export class PaymentService {
  static async recordPayment(data: PaymentInput) {
    return prisma.payment.create({
      data: {
        memberId: data.memberId,
        amount: data.amount,
        paymentMethod: data.paymentMethod,
        notes: data.notes || null,
      },
    });
  }

  static async getMemberPayments(memberId: string) {
    return prisma.payment.findMany({
      where: { memberId },
      orderBy: { createdAt: 'desc' },
    });
  }

  static async getPaymentHistory(limit = 50) {
    return prisma.payment.findMany({
      include: {
        member: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            phone: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
      take: limit,
    });
  }

  static async getTotalPayments(memberId: string) {
    const result = await prisma.payment.aggregate({
      where: { memberId },
      _sum: { amount: true },
    });
    return result._sum.amount || 0;
  }

  static async getDailyPayments(date: Date) {
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);

    const payments = await prisma.payment.findMany({
      where: {
        createdAt: {
          gte: startOfDay,
          lte: endOfDay,
        },
      },
      include: {
        member: {
          select: {
            firstName: true,
            lastName: true,
            phone: true,
          },
        },
      },
    });

    const total = payments.reduce((sum, p) => sum + p.amount, 0);

    return { payments, total, date };
  }

  static async generateReceipt(paymentId: string) {
    const payment = await prisma.payment.findUnique({
      where: { id: paymentId },
      include: {
        member: true,
      },
    });

    if (!payment) throw new Error('Payment not found');

    return payment;
  }
}
