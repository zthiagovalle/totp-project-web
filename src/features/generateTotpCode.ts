import { TOTP } from "totp-generator";

function sanitizeSecretKey(key: string): string {
  return key.toUpperCase().replace(/[^A-Z2-7]/g, "");
}

export default async function generateTotpCode(
  secretKey: string,
  timestamp: number = Date.now(),
): Promise<{ otp: string; expires: number }> {
  const sanitizedKey = sanitizeSecretKey(secretKey);
  let totpCode: { otp: string; expires: number };
  try {
    totpCode = await TOTP.generate(sanitizedKey, { timestamp });
  } catch (error) {
    throw new Error(
      `Failed to generate TOTP code: ${(error as Error).message}`,
    );
  }

  return totpCode;
}
