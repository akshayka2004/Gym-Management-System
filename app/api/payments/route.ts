import { NextRequest } from 'next/server';
import { PaymentService } from '@/lib/services/payment.service';
import { paymentSchema } from '@/lib/validations';
import { ApiResponse } from '@/lib/api-response';
import { withAuth } from '@/lib/middleware';

async function getPayments(req: NextRequest) {
  try {
    const searchParams = req.nextUrl.searchParams;
    const memberId = searchParams.get('memberId');

    if (memberId) {
      const payments = await PaymentService.getMemberPayments(memberId);
      return ApiResponse.success(payments);
    }

    const payments = await PaymentService.getPaymentHistory();
    return ApiResponse.success(payments);
  } catch (error) {
    console.error('[v0] Get payments error:', error);
    return ApiResponse.error('Failed to fetch payments', 500);
  }
}

async function recordPaymentHandler(req: NextRequest) {
  try {
    const body = await req.json();
    const data = paymentSchema.parse(body);

    const payment = await PaymentService.recordPayment(data);
    return ApiResponse.created(payment);
  } catch (error) {
    console.error('[v0] Create payment error:', error);
    if (error instanceof Error && error.message.includes('validation')) {
      return ApiResponse.error('Invalid input', 400);
    }
    return ApiResponse.error('Failed to record payment', 500);
  }
}

export const GET = withAuth(getPayments);
export const POST = withAuth(recordPaymentHandler);
