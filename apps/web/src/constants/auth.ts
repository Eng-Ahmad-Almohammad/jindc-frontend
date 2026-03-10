/**
 * RSA public key (PEM) for encrypting auth-sensitive payloads (password, OTP).
 * Backend uses RSA-OAEP with SHA-256.
 * Normalizes literal \n in env to actual newlines for PEM format.
 */
export const AUTH_RSA_PUBLIC_KEY_PEM = (
  process.env.NEXT_PUBLIC_AUTH_RSA_PUBLIC_KEY_PEM || ""
).replace(/\\n/g, "\n");
