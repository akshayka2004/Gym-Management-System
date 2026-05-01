import { NextRequest } from 'next/server';
import prisma from '@/lib/prisma';
import { loginSchema } from '@/lib/validations';
import { verifyPassword, generateToken, setAuthCookie } from '@/lib/auth';
import { ApiResponse } from '@/lib/api-response';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email, password } = loginSchema.parse(body);

    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      return ApiResponse.error('Invalid credentials', 401);
    }

    const passwordValid = await verifyPassword(password, user.passwordHash);
    if (!passwordValid) {
      return ApiResponse.error('Invalid credentials', 401);
    }

    const token = generateToken({
      userId: user.id,
      email: user.email,
      role: user.role,
    });

    await setAuthCookie(token);

    return ApiResponse.success(
      {
        user: {
          id: user.id,
          email: user.email,
          role: user.role,
        },
        token,
      },
      'Login successful'
    );
  } catch (error) {
    console.error('[v0] Login error:', error);
    if (error instanceof Error && error.message.includes('validation')) {
      return ApiResponse.error('Invalid input', 400);
    }
    return ApiResponse.error('Login failed', 500);
  }
}
