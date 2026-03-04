/**
 * RSA public key (PEM) used for encrypting auth-sensitive payloads (e.g. password, OTP code)
 * before sending to the backend. Backend uses RSA-OAEP with SHA-256.
 */
export const AUTH_RSA_PUBLIC_KEY_PEM = `-----BEGIN PUBLIC KEY-----
MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAmra7atwYwjpXVg8f0FqQ
7pwBl8N2Fget5dj1oLlYFAC65kJcbwg9ZM0XQKJLuXOz3QCcLiVB/CoW8hbFa97m
kOxhkyEgp7zLUtyvhlO6De/CjK2t1bnhNso/ONlBJLUg5Bo1+Ta37UEhnnn0Y+Mr
G3rIcYWKEsOqxwv7NSuDxr44Yc/5CnOe0m3SivUPWuxrz3KXocKFgARDHmtOivAA
MwpIXEDBIqHPq//lhP1LdeIQzZ33Sgw5SP03xhh+sT7TL+86jU07191CeQWbnqlo
xUF84KlYjYucweif73hb+MB5KTnqZEMdvJ2WDaoqrKdV895bIqmTaohjp8EjMK3e
BwIDAQAB
-----END PUBLIC KEY-----`;
