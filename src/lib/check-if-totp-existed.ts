import type { TotpHistoryResult } from "@/types";
import generateTotpCode from "./generate-totp-code";

export default async function checkIfTotpExisted(
  secretKey: string,
  totpCode: string,
  days: number,
): Promise<TotpHistoryResult> {
  if (!secretKey || !totpCode || !days) {
    throw new Error("All parameters (secretKey, totpCode, days) are required.");
  }

  const now = Date.now();
  const step = 30000;
  const startTs = now - days * 24 * 60 * 60 * 1000;

  for (let ts = startTs; ts <= now; ts += step) {
    try {
      const { otp, expires } = await generateTotpCode(secretKey, ts);
      if (otp === totpCode) {
        const dateObj = new Date(ts);
        const date = dateObj.toLocaleDateString("pt-BR", {
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
        });
        const timeStartObj = new Date(expires - 30000);
        const timeStart = timeStartObj.toLocaleTimeString("pt-BR", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        });
        const timeEndObj = new Date(expires);
        const timeEnd = timeEndObj.toLocaleTimeString("pt-BR", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        });

        return {
          found: true,
          date,
          timeStart,
          timeEnd,
        };
      }
    } catch (error) {
      throw new Error(
        `Fail to generate TOTP at ${ts}: ${(error as Error).message}`,
      );
    }
  }

  return { found: false };
}
