import prisma from '@/lib/prisma';
import axios from 'axios';

interface WhatsAppMessage {
  recipientPhone: string;
  templateName: string;
  parameters?: Record<string, string>;
}

export class NotificationService {
  static async logNotification(
    memberId: string,
    type: string,
    message: string,
    status: string = 'PENDING'
  ) {
    return prisma.notificationLog.create({
      data: {
        memberId,
        type,
        message,
        status,
      },
    });
  }

  static async sendWhatsAppNotification(data: WhatsAppMessage) {
    try {
      const phoneNumber = data.recipientPhone.replace(/\D/g, '');
      const whatsappBusinessId = process.env.WHATSAPP_BUSINESS_ACCOUNT_ID;
      const whatsappAccessToken = process.env.WHATSAPP_ACCESS_TOKEN;

      if (!whatsappBusinessId || !whatsappAccessToken) {
        console.error('[v0] WhatsApp credentials not configured');
        return { success: false, error: 'WhatsApp not configured' };
      }

      const url = `https://graph.instagram.com/v18.0/${whatsappBusinessId}/messages`;

      const payload = {
        messaging_product: 'whatsapp',
        to: phoneNumber,
        type: 'template',
        template: {
          name: data.templateName,
          language: {
            code: 'en_US',
          },
          ...(data.parameters && {
            components: [
              {
                type: 'body',
                parameters: Object.values(data.parameters).map((value) => ({
                  type: 'text',
                  text: value,
                })),
              },
            ],
          }),
        },
      };

      const response = await axios.post(url, payload, {
        headers: {
          Authorization: `Bearer ${whatsappAccessToken}`,
          'Content-Type': 'application/json',
        },
      });

      return { success: true, messageId: response.data.messages?.[0]?.id };
    } catch (error) {
      console.error('[v0] WhatsApp send error:', error);
      return { success: false, error: String(error) };
    }
  }

  static async getNotificationLogs(memberId: string) {
    return prisma.notificationLog.findMany({
      where: { memberId },
      orderBy: { createdAt: 'desc' },
      take: 50,
    });
  }

  static async updateNotificationStatus(notificationId: string, status: string) {
    return prisma.notificationLog.update({
      where: { id: notificationId },
      data: { status },
    });
  }

  static async sendMembershipExpiryReminders() {
    const { MembershipService } = await import('./membership.service');
    const expiringMemberships = await MembershipService.getExpiringMemberships(3);

    for (const membership of expiringMemberships) {
      const daysLeft = Math.ceil(
        (membership.expiryDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
      );

      const message = `Hi ${membership.member.firstName}, your ${membership.plan.name} membership expires in ${daysLeft} days. Please renew to continue.`;

      await this.logNotification(
        membership.memberId,
        'MEMBERSHIP_EXPIRY',
        message,
        'PENDING'
      );

      if (membership.member.phone) {
        await this.sendWhatsAppNotification({
          recipientPhone: membership.member.phone,
          templateName: 'membership_expiry_reminder',
          parameters: {
            member_name: membership.member.firstName,
            plan_name: membership.plan.name,
            days_left: daysLeft.toString(),
          },
        });
      }
    }
  }

  static async sendPaymentDueReminders() {
    const members = await prisma.member.findMany({
      where: { isActive: true },
      include: {
        payments: {
          orderBy: { createdAt: 'desc' },
          take: 1,
        },
        memberships: {
          where: {
            expiryDate: {
              gt: new Date(),
            },
          },
        },
      },
    });

    for (const member of members) {
      const lastPayment = member.payments[0];
      const membership = member.memberships[0];

      if (!membership) continue;

      const daysSinceLastPayment = lastPayment
        ? Math.floor(
            (new Date().getTime() - lastPayment.createdAt.getTime()) / (1000 * 60 * 60 * 24)
          )
        : 999;

      if (daysSinceLastPayment > 7) {
        const message = `Hi ${member.firstName}, your membership is active but we haven't received payment in ${daysSinceLastPayment} days. Please pay to avoid service interruption.`;

        await this.logNotification(member.id, 'PAYMENT_DUE', message, 'PENDING');

        if (member.phone) {
          await this.sendWhatsAppNotification({
            recipientPhone: member.phone,
            templateName: 'payment_due_reminder',
            parameters: {
              member_name: member.firstName,
              days_overdue: daysSinceLastPayment.toString(),
            },
          });
        }
      }
    }
  }
}
