import { NextRequest } from 'next/server';
import { MemberService } from '@/lib/services/member.service';
import { memberSchema } from '@/lib/validations';
import { ApiResponse } from '@/lib/api-response';
import { withAuth } from '@/lib/middleware';

async function getMemberHandler(
  req: NextRequest,
  { params }: { params: Promise<{ memberId: string }> }
) {
  try {
    const { memberId } = await params;
    const member = await MemberService.getMember(memberId);

    if (!member) {
      return ApiResponse.notFound();
    }

    return ApiResponse.success(member);
  } catch (error) {
    console.error('[v0] Get member error:', error);
    return ApiResponse.error('Failed to fetch member', 500);
  }
}

async function updateMemberHandler(
  req: NextRequest,
  { params }: { params: Promise<{ memberId: string }> }
) {
  try {
    const { memberId } = await params;
    const body = await req.json();
    const data = memberSchema.partial().parse(body);

    const member = await MemberService.updateMember(memberId, data);
    return ApiResponse.success(member, 'Member updated');
  } catch (error) {
    console.error('[v0] Update member error:', error);
    if (error instanceof Error && error.message.includes('validation')) {
      return ApiResponse.error('Invalid input', 400);
    }
    return ApiResponse.error('Failed to update member', 500);
  }
}

async function deleteMemberHandler(
  req: NextRequest,
  { params }: { params: Promise<{ memberId: string }> }
) {
  try {
    const { memberId } = await params;
    const member = await MemberService.deactivateMember(memberId);
    return ApiResponse.success(member, 'Member deactivated');
  } catch (error) {
    console.error('[v0] Delete member error:', error);
    return ApiResponse.error('Failed to deactivate member', 500);
  }
}

export const GET = withAuth(getMemberHandler);
export const PUT = withAuth(updateMemberHandler);
export const DELETE = withAuth(deleteMemberHandler);
