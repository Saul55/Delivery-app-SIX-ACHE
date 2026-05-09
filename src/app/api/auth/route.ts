import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const body = await request.json();
  const { action, email, name, phone } = body;

  if (action === 'login') {
    return NextResponse.json({
      success: true,
      user: {
        id: `user-${Date.now()}`,
        name: email.split('@')[0],
        email,
        phone: '',
      },
    });
  }

  if (action === 'register') {
    return NextResponse.json({
      success: true,
      user: {
        id: `user-${Date.now()}`,
        name,
        email,
        phone,
      },
    });
  }

  return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
}
