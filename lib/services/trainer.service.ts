import prisma from '@/lib/prisma';
import { TrainerInput, PTSessionInput } from '@/lib/validations';

export class TrainerService {
  static async createTrainer(data: TrainerInput) {
    return prisma.trainer.create({
      data: {
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email || null,
        phone: data.phone,
        specialization: data.specialization || null,
        isActive: true,
      },
    });
  }

  static async updateTrainer(trainerId: string, data: Partial<TrainerInput>) {
    return prisma.trainer.update({
      where: { id: trainerId },
      data: {
        ...(data.firstName && { firstName: data.firstName }),
        ...(data.lastName && { lastName: data.lastName }),
        ...(data.email !== undefined && { email: data.email || null }),
        ...(data.phone && { phone: data.phone }),
        ...(data.specialization !== undefined && { specialization: data.specialization || null }),
      },
    });
  }

  static async getTrainer(trainerId: string) {
    return prisma.trainer.findUnique({
      where: { id: trainerId },
      include: {
        assignments: {
          include: { member: true },
        },
        ptSessions: {
          orderBy: { sessionDate: 'desc' },
          take: 20,
        },
      },
    });
  }

  static async listTrainers() {
    return prisma.trainer.findMany({
      where: { isActive: true },
      include: {
        assignments: {
          select: {
            memberId: true,
          },
        },
      },
      orderBy: { firstName: 'asc' },
    });
  }

  static async deactivateTrainer(trainerId: string) {
    return prisma.trainer.update({
      where: { id: trainerId },
      data: { isActive: false },
    });
  }

  static async assignTrainerToMember(trainerId: string, memberId: string) {
    return prisma.trainerAssignment.create({
      data: {
        trainerId,
        memberId,
        assignedDate: new Date(),
      },
      include: {
        trainer: true,
        member: true,
      },
    });
  }

  static async getMemberTrainers(memberId: string) {
    return prisma.trainerAssignment.findMany({
      where: { memberId },
      include: { trainer: true },
      orderBy: { assignedDate: 'desc' },
    });
  }

  static async createPTSession(data: PTSessionInput) {
    return prisma.ptSession.create({
      data: {
        trainerId: data.trainerId,
        memberId: data.memberId,
        sessionDate: new Date(data.sessionDate),
        notes: data.notes || null,
      },
    });
  }

  static async getTrainerSessions(trainerId: string, days = 30) {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    return prisma.ptSession.findMany({
      where: {
        trainerId,
        sessionDate: {
          gte: startDate,
        },
      },
      include: {
        member: true,
      },
      orderBy: { sessionDate: 'desc' },
    });
  }

  static async getMemberSessions(memberId: string, days = 30) {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    return prisma.ptSession.findMany({
      where: {
        memberId,
        sessionDate: {
          gte: startDate,
        },
      },
      include: {
        trainer: true,
      },
      orderBy: { sessionDate: 'desc' },
    });
  }
}
