import { TOTP } from "totp-generator";

export default async function generateTotpCode(
  secretKey: string,
  timestamp: number = Date.now(),
): Promise<{ otp: string; expires: number }> {
  let totpCode: { otp: string; expires: number };
  try {
    totpCode = await TOTP.generate(secretKey, { timestamp });
  } catch (error) {
    throw new Error(
      `Failed to generate TOTP code: ${(error as Error).message}`,
    );
  }

  return totpCode;
}
