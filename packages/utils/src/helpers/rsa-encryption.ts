import * as forge from "node-forge";

/**
 * RSA Encryption Utility.
 * Matches backend implementation: RSA-OAEP with SHA-256.
 */
export class RSAEncryption {
  publicKey: forge.pki.rsa.PublicKey | null = null;

  constructor(publicKeyPem: string) {
    this.publicKeyPem = publicKeyPem;
    this._initializeKey();
  }

  private readonly publicKeyPem: string;

  /**
   * Initialize and parse the public key from PEM format.
   */
  private _initializeKey(): void {
    try {
      this.publicKey = forge?.pki?.publicKeyFromPem(
        this.publicKeyPem,
      ) as forge.pki.rsa.PublicKey;
    } catch (error) {
      console.error(
        `Failed to parse public key: ${error instanceof Error ? error?.message : String(error)}`,
      );
      return;
    }
  }

  /**
   * Encrypt data using RSA-OAEP with SHA-256.
   * @param data - Data to encrypt (password, OTP code, etc.)
   * @returns Base64-encoded encrypted data with ENC: prefix
   */
  encrypt(data: string): string {
    if (!this?.publicKey) {
      console.error("Public key not initialized");
      return "";
    }

    try {
      const encrypted = this?.publicKey?.encrypt(data, "RSA-OAEP", {
        md: forge?.md?.sha256?.create(),
        mgf1: {
          md: forge?.md?.sha256?.create(),
        },
      });

      const base64 = forge?.util?.encode64(encrypted);
      return `ENC:${base64}`;
    } catch (error) {
      console.error(
        `Encryption failed: ${error instanceof Error ? error?.message : String(error)}`,
      );
      return "";
    }
  }

  /**
   * Encrypt multiple fields at once.
   * @param data - Object with fields to encrypt
   * @returns Object with encrypted fields
   */
  encryptFields<T extends Record<string, unknown>>(data: T): T {
    const encrypted = { ...data } as Record<string, unknown>;
    for (const [key, value] of Object.entries(data)) {
      if (typeof value === "string" && value?.length > 0) {
        encrypted[key] = this?.encrypt(value);
      } else {
        encrypted[key] = value;
      }
    }
    return encrypted as T;
  }
}

/**
 * Returns an RSA encryptor for the given public key PEM.
 * Use to encrypt password or OTP code before sending in auth API bodies.
 */
export function getAuthEncryptor(publicKeyPem: string): RSAEncryption {
  return new RSAEncryption(publicKeyPem);
}

/**
 * Encrypts a single auth-sensitive value (e.g. password, OTP code) with the given public key.
 * Matches backend: RSA-OAEP with SHA-256 + base64 + "ENC:" prefix.
 * @param data - Data to encrypt
 * @param publicKeyPem - RSA public key in PEM format
 */
export function encryptAuthValue(
  data: string,
  publicKeyPem: string,
): Promise<string> {
  return Promise.resolve(getAuthEncryptor(publicKeyPem).encrypt(data));
}
