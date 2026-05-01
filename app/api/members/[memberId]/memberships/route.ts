import { NextRequest } from 'next/server';
import { MembershipService } from '@/lib/services/membership.service';
import { ApiResponse } from '@/lib/api-response';
import { withAuth } from '@/lib/middleware';

async function getMembershipStatusHandler(
  req: NextRequest,
  { params }: { params: Promise<{ memberId: string }> }
) {
  try {
    const { memberId } = await params;
    const status = await MembershipService.getMembershipStatus(memberId);
    return ApiResponse.success(status);
  } catch (error) {
    console.error('[v0] Get membership status error:', error);
    return ApiResponse.error('Failed to fetch membership status', 500);
  }
}

async function addMembershipHandler(
  req: NextRequest,
  { params }: { params: Promise<{ memberId: string }> }
) {
  try {
    const { memberId } = await params;
    const { planId } = await req.json();

    if (!planId) {
      return ApiResponse.error('Plan ID is required', 400);
    }

    const membership = await MembershipService.addMembership(memberId, planId);
    return ApiResponse.created(membership);
  } catch (error) {
    console.error('[v0] Add membership error:', error);
    if (error instanceof Error && error.message.includes('not found')) {
      return ApiResponse.notFound();
    }
    return ApiResponse.error('Failed to add membership', 500);
  }
}

export const GET = withAuth(getMembershipStatusHandler);
export const POST = withAuth(addMembershipHandler);
