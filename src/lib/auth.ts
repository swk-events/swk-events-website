import { SignJWT, jwtVerify } from 'jose';

export const ADMIN_SESSION_COOKIE = 'swk_admin_session';
const SESSION_TTL = '7d';

function getSecret() {
  const secret = process.env.ADMIN_SESSION_SECRET?.trim();
  if (!secret || secret.length < 16) {
    throw new Error('ADMIN_SESSION_SECRET must be set (min 16 characters)');
  }
  return new TextEncoder().encode(secret);
}

export function validateAdminCredentials(username: string, password: string): boolean {
  const expectedUser = process.env.ADMIN_USERNAME?.trim();
  const expectedPass = process.env.ADMIN_PASSWORD?.trim();
  if (!expectedUser || !expectedPass) return false;
  return username.trim() === expectedUser && password === expectedPass;
}

export async function createAdminSessionToken(): Promise<string> {
  return new SignJWT({ role: 'admin' })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime(SESSION_TTL)
    .sign(getSecret());
}

export async function verifyAdminSessionToken(token: string): Promise<boolean> {
  try {
    await jwtVerify(token, getSecret());
    return true;
  } catch {
    return false;
  }
}

export async function verifyAdminCookieValue(
  token: string | undefined
): Promise<boolean> {
  if (!token) return false;
  try {
    return await verifyAdminSessionToken(token);
  } catch {
    return false;
  }
}
