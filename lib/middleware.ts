import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from './auth';

export function withAuth(handler: Function) {
  return async (req: NextRequest, ...args: any[]) => {
    try {
      const authHeader = req.headers.get('authorization');
      const token = authHeader?.replace('Bearer ', '');

      if (!token) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      }

      const payload = verifyToken(token);
      if (!payload) {
        return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
      }

      // Attach user info to request for use in handler
      const requestWithUser = Object.assign(req, { user: payload });
      return handler(requestWithUser, ...args);
    } catch (error) {
      console.error('[v0] Auth middleware error:', error);
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
  };
}

export function withAdminAuth(handler: Function) {
  return async (req: NextRequest, ...args: any[]) => {
    try {
      const authHeader = req.headers.get('authorization');
      const token = authHeader?.replace('Bearer ', '');

      if (!token) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      }

      const payload = verifyToken(token);
      if (!payload || payload.role !== 'ADMIN') {
        return NextResponse.json({ error: 'Admin access required' }, { status: 403 });
      }

      const requestWithUser = Object.assign(req, { user: payload });
      return handler(requestWithUser, ...args);
    } catch (error) {
      console.error('[v0] Admin auth middleware error:', error);
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
  };
}

export function apiErrorHandler(error: unknown) {
  if (error instanceof Error) {
    if (error.message.includes('not found')) {
      return NextResponse.json({ error: error.message }, { status: 404 });
    }
    if (error.message.includes('Invalid')) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
  }
  console.error('[v0] API error:', error);
  return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
}
