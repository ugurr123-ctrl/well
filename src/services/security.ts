/**
 * Cryptographic PIN hashing (SHA-256) and WebAuthn local biometric helper.
 * Keeps all sensitive secrets strictly on-device.
 */

export async function hashPin(pin: string): Promise<string> {
  const normalized = `veloura_pin_v1:${pin.trim()}`;
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const data = new TextEncoder().encode(normalized);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(hashBuffer))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  // Fallback deterministic digest if subtle crypto unavailable in non-secure context
  let hash = 0;
  for (let i = 0; i < normalized.length; i++) {
    hash = (hash << 5) - hash + normalized.charCodeAt(i);
    hash |= 0;
  }
  return `fb_${Math.abs(hash).toString(16)}`;
}

export async function isBiometricSupported(): Promise<boolean> {
  if (typeof window === 'undefined' || !window.PublicKeyCredential) return false;
  try {
    if (typeof PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable === 'function') {
      return await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable();
    }
    return false;
  } catch {
    return false;
  }
}

export async function registerBiometricLock(): Promise<string | null> {
  try {
    const supported = await isBiometricSupported();
    if (!supported) return null;
    const challenge = new Uint8Array(32);
    crypto.getRandomValues(challenge);
    const userId = new Uint8Array(16);
    crypto.getRandomValues(userId);

    const cred = (await navigator.credentials.create({
      publicKey: {
        challenge,
        rp: { name: 'OnlyWe Sanctuary' },
        user: {
          id: userId,
          name: 'onlywe-couple',
          displayName: 'OnlyWe Sanctuary',
        },
        pubKeyCredParams: [{ type: 'public-key', alg: -7 }],
        authenticatorSelection: {
          authenticatorAttachment: 'platform',
          userVerification: 'required',
        },
        timeout: 45000,
      },
    })) as PublicKeyCredential | null;

    return cred ? cred.id : null;
  } catch {
    return null;
  }
}

export async function verifyBiometricLock(): Promise<boolean> {
  try {
    const supported = await isBiometricSupported();
    if (!supported) return false;
    const challenge = new Uint8Array(32);
    crypto.getRandomValues(challenge);
    const assertion = await navigator.credentials.get({
      publicKey: {
        challenge,
        userVerification: 'required',
        timeout: 45000,
      },
    });
    return !!assertion;
  } catch {
    return false;
  }
}
