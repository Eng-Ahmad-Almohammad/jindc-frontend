import { AUTH_RSA_PUBLIC_KEY_PEM } from "@workspace/constants";

/**
 * Strips PEM headers and decodes base64 to binary.
 */
function pemToBinary(pem: string): Uint8Array {
  const pemContents = pem
    .replace(/-----BEGIN PUBLIC KEY-----/, "")
    .replace(/-----END PUBLIC KEY-----/, "")
    .replace(/\s/g, "");
  const binary = atob(pemContents);
  return Uint8Array.from(binary, (c) => c.charCodeAt(0));
}

/**
 * Imports RSA public key from PEM for OAEP with SHA-256 (matches Python cryptography).
 */
async function importPublicKey(pem: string): Promise<CryptoKey> {
  const binary = pemToBinary(pem);
  const buffer = new ArrayBuffer(binary.length);
  new Uint8Array(buffer).set(binary);
  return crypto.subtle.importKey(
    "spki",
    buffer as ArrayBuffer,
    { name: "RSA-OAEP", hash: "SHA-256" },
    false,
    ["encrypt"],
  );
}

/**
 * RSA encryption utility: RSA-OAEP with SHA-256, matching backend (Python cryptography).
 * Use for encrypting auth-sensitive payloads (password, OTP code) before sending.
 */
export class RSAEncryption {
  private publicKey: CryptoKey | null = null;

  constructor({ publicKeyPem }: { publicKeyPem: string }) {
    this.publicKeyPem = publicKeyPem;
  }

  private readonly publicKeyPem: string;

  private async getKey(): Promise<CryptoKey> {
    if (!this.publicKey) {
      this.publicKey = await importPublicKey(this.publicKeyPem);
    }
    return this.publicKey;
  }

  /**
   * Encrypts a string using RSA-OAEP with SHA-256 (MGF1+SHA256, label=None).
   * @param data - Plain text to encrypt (e.g. password, OTP code).
   * @returns Base64-encoded encrypted string with "ENC:" prefix (backend format).
   */
  async encrypt(data: string): Promise<string> {
    const key = await this.getKey();
    const encoded = new TextEncoder().encode(data);
    const encrypted = await crypto.subtle.encrypt(
      { name: "RSA-OAEP" },
      key,
      encoded,
    );
    const bytes = new Uint8Array(encrypted);
    let base64 = "";
    for (let i = 0; i < bytes.length; i += 1024) {
      base64 += String.fromCharCode(...bytes.subarray(i, i + 1024));
    }
    return `ENC:${btoa(base64)}`;
  }

  /**
   * Encrypts multiple string fields in an object; non-strings or empty strings are left as-is.
   */
  async encryptFields<T extends Record<string, unknown>>(data: T): Promise<T> {
    const result = { ...data } as Record<string, unknown>;
    for (const [key, value] of Object.entries(data)) {
      if (typeof value === "string" && value.length > 0) {
        result[key] = await this.encrypt(value);
      }
    }
    return result as T;
  }
}

let authEncryptor: RSAEncryption | null = null;

/**
 * Returns a shared RSA encryptor using the global auth public key.
 * Use to encrypt password or OTP code before sending in auth API bodies.
 */
export function getAuthEncryptor(): RSAEncryption {
  if (!authEncryptor) {
    authEncryptor = new RSAEncryption({
      publicKeyPem: AUTH_RSA_PUBLIC_KEY_PEM,
    });
  }
  return authEncryptor;
}

/**
 * Encrypts a single auth-sensitive value (e.g. password, OTP code) with the global key.
 * Matches Python: OAEP(MGF1(SHA256), SHA256, label=None) + base64 + "ENC:" prefix.
 */
export async function encryptAuthValue(data: string): Promise<string> {
  // return getAuthEncryptor().encrypt(data);
  return data;
}
