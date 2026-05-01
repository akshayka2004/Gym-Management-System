import { NextRequest } from 'next/server';
import { MembershipService } from '@/lib/services/membership.service';
import { membershipPlanSchema } from '@/lib/validations';
import { ApiResponse } from '@/lib/api-response';
import { withAuth } from '@/lib/middleware';

async function getPlansHandler(req: NextRequest) {
  try {
    const plans = await MembershipService.listPlans();
    return ApiResponse.success(plans);
  } catch (error) {
    console.error('[v0] Get plans error:', error);
    return ApiResponse.error('Failed to fetch plans', 500);
  }
}

async function createPlanHandler(req: NextRequest) {
  try {
    const body = await req.json();
    const data = membershipPlanSchema.parse(body);

    const plan = await MembershipService.createPlan(data);
    return ApiResponse.created(plan);
  } catch (error) {
    console.error('[v0] Create plan error:', error);
    if (error instanceof Error && error.message.includes('validation')) {
      return ApiResponse.error('Invalid input', 400);
    }
    return ApiResponse.error('Failed to create plan', 500);
  }
}

export const GET = withAuth(getPlansHandler);
export const POST = withAuth(createPlanHandler);
