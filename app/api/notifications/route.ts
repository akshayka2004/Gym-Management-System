import { NextRequest } from 'next/server';
import { NotificationService } from '@/lib/services/notification.service';
import { ApiResponse } from '@/lib/api-response';
import { withAuth } from '@/lib/middleware';

async function getNotificationsHandler(req: NextRequest) {
  try {
    const searchParams = req.nextUrl.searchParams;
    const memberId = searchParams.get('memberId');

    if (!memberId) {
      return ApiResponse.error('Member ID is required', 400);
    }

    const logs = await NotificationService.getNotificationLogs(memberId);
    return ApiResponse.success(logs);
  } catch (error) {
    console.error('[v0] Get notifications error:', error);
    return ApiResponse.error('Failed to fetch notifications', 500);
  }
}

async function sendNotificationsHandler(req: NextRequest) {
  try {
    const body = await req.json();
    const { action, memberId } = body;

    if (action === 'send-expiry-reminders') {
      await NotificationService.sendMembershipExpiryReminders();
      return ApiResponse.success(null, 'Expiry reminders sent');
    }

    if (action === 'send-payment-reminders') {
      await NotificationService.sendPaymentDueReminders();
      return ApiResponse.success(null, 'Payment reminders sent');
    }

    return ApiResponse.error('Invalid action', 400);
  } catch (error) {
    console.error('[v0] Send notifications error:', error);
    return ApiResponse.error('Failed to send notifications', 500);
  }
}

export const GET = withAuth(getNotificationsHandler);
export const POST = withAuth(sendNotificationsHandler);
