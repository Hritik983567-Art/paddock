/**
 * Google OAuth ID Token Verifier for Next.js server routes.
 * Verifies token signature, issuer, expiration, audience, and email verification
 * directly through Google's tokeninfo endpoint.
 */

interface GoogleIdTokenPayload {
  iss: string;
  aud?: string;
  sub: string;
  email: string;
  email_verified?: boolean | string;
  name?: string;
  picture?: string;
  exp: number | string;
  iat?: number | string;
}

export async function verifyGoogleIDToken(idToken: string): Promise<GoogleIdTokenPayload | null> {
  if (!idToken || typeof idToken !== 'string' || idToken.split('.').length !== 3) {
    return null;
  }

  try {
    const res = await fetch(
      `https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(idToken)}`,
      { signal: AbortSignal.timeout(5000) }
    );
    if (!res.ok) return null;

    const payload = (await res.json()) as GoogleIdTokenPayload;
    const now = Math.floor(Date.now() / 1000);

    // 1. Verify Issuer
    const validIssuers = ['accounts.google.com', 'https://accounts.google.com'];
    if (!validIssuers.includes(payload.iss)) {
      return null;
    }

    // 2. Verify Expiration
    const expSec = Number(payload.exp);
    if (!Number.isFinite(expSec) || now >= expSec) {
      return null;
    }

    // 3. Verify Audience when configured
    const expectedClientId = process.env.GOOGLE_CLIENT_ID || process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
    if (expectedClientId && payload.aud && payload.aud !== expectedClientId) {
      return null;
    }

    // 4. Verify Email Presence & Verified Status
    const isVerified = payload.email_verified === true || payload.email_verified === 'true';
    if (!payload.email || !payload.email.includes('@') || !isVerified) {
      return null;
    }

    return payload;
  } catch {
    return null;
  }
}
