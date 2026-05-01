import { NextRequest } from 'next/server';
import { MemberService } from '@/lib/services/member.service';
import { memberSchema } from '@/lib/validations';
import { ApiResponse } from '@/lib/api-response';
import { withAuth } from '@/lib/middleware';

async function getMembers(req: NextRequest) {
  try {
    const members = await MemberService.listMembers();
    return ApiResponse.success(members);
  } catch (error) {
    console.error('[v0] Get members error:', error);
    return ApiResponse.error('Failed to fetch members', 500);
  }
}

async function createMember(req: NextRequest) {
  try {
    const body = await req.json();
    const data = memberSchema.parse(body);

    const member = await MemberService.createMember(data);
    return ApiResponse.created(member);
  } catch (error) {
    console.error('[v0] Create member error:', error);
    if (error instanceof Error && error.message.includes('validation')) {
      return ApiResponse.error('Invalid input', 400);
    }
    return ApiResponse.error('Failed to create member', 500);
  }
}

export const GET = withAuth(getMembers);
export const POST = withAuth(createMember);
