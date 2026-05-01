import { NextResponse } from 'next/server';

export const ApiResponse = {
  success: (data: any, message = 'Success', status = 200) => {
    return NextResponse.json({ success: true, message, data }, { status });
  },

  error: (error: string, status = 400) => {
    return NextResponse.json({ success: false, error }, { status });
  },

  created: (data: any) => {
    return NextResponse.json({ success: true, data }, { status: 201 });
  },

  notFound: () => {
    return NextResponse.json({ success: false, error: 'Not found' }, { status: 404 });
  },

  unauthorized: () => {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  },

  forbidden: () => {
    return NextResponse.json({ success: false, error: 'Forbidden' }, { status: 403 });
  },
};
