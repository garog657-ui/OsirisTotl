import { NextResponse } from 'next/server';
import { createSessionToken, SESSION_COOKIE } from '../../../../lib/auth';

export async function POST(req: Request) {
  try {
    const { key } = await req.json();
    const expected = process.env.PANEL_ACCESS_KEY;

    if (!key || !expected || key !== expected) {
      return NextResponse.json({ error: 'Invalid key' }, { status: 401 });
    }

    const token = await createSessionToken('panel');
    const res = NextResponse.json({ ok: true });

    res.cookies.set({
      name: SESSION_COOKIE,
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 7 * 24 * 60 * 60,
    });

    return res;
  } catch {
    return NextResponse.json({ error: 'Bad request' }, { status: 400 });
  }
}
