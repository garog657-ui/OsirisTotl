import { SignJWT, jwtVerify } from 'jose';

export const SESSION_COOKIE = 'tigran_panel_session';

function getSecret() {
  const secret = process.env.PANEL_JWT_SECRET;
  if (!secret) throw new Error('PANEL_JWT_SECRET is not set');
  return new TextEncoder().encode(secret);
}

export async function createSessionToken(sub = 'panel') {
  return await new SignJWT({ sub })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(getSecret());
}

export async function verifySessionToken(token?: string) {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, getSecret());
    return payload;
  } catch {
    return null;
  }
}
