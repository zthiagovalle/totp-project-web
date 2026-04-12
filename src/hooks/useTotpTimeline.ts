import { useEffect, useState } from "react";
import generateTotpCode from "../features/generateTotpCode";
import type { TotpCodeItem, UseTotpTimelineReturn } from "../types";

export default function useTotpTimeline({
  secretKey,
  totpCode,
}: {
  secretKey: string;
  totpCode: string;
}): UseTotpTimelineReturn {
  const [upcomingCodes, setUpcomingCodes] = useState<TotpCodeItem[]>([]);
  const [latestCodes, setLatestCodes] = useState<TotpCodeItem[]>([]);

  useEffect(() => {
    setLatestCodes([]);
    setUpcomingCodes([]);

    if (!totpCode || !secretKey) {
      return;
    }

    const getNext30SecondTimestamp = (): number => {
      const now = Date.now();
      const secondsSinceEpoch = Math.floor(now / 1000);
      const nextMultiple = Math.ceil((secondsSinceEpoch + 1) / 30) * 30;
      return nextMultiple * 1000;
    };

    const getLast30SecondTimestamp = (): number => {
      const now = Date.now();
      const secondsSinceEpoch = Math.floor(now / 1000);
      const lastMultiple = Math.floor(secondsSinceEpoch / 30) * 30;
      return lastMultiple * 1000 - 30000;
    };

    const nextCodeStart = getNext30SecondTimestamp();
    const lastCodeStart = getLast30SecondTimestamp();

    const generateCodes = async () => {
      const futurePromises = Array.from({ length: 5 }, (_, i) =>
        generateTotpCode(secretKey, nextCodeStart + i * 30000),
      );

      const pastPromises = Array.from({ length: 5 }, (_, i) =>
        generateTotpCode(secretKey, lastCodeStart - i * 30000),
      );

      const [futureResults, pastResults] = await Promise.all([
        Promise.all(futurePromises),
        Promise.all(pastPromises),
      ]);

      const upcoming: TotpCodeItem[] = futureResults.map((result, i) => {
        const start = new Date(nextCodeStart + i * 30000);
        return {
          start,
          end: new Date(start.getTime() + 30000),
          code: result.otp,
        };
      });

      const latest: TotpCodeItem[] = pastResults.map((result, i) => {
        const start = new Date(lastCodeStart - i * 30000);
        return {
          start,
          end: new Date(start.getTime() + 30000),
          code: result.otp,
        };
      });

      setUpcomingCodes(upcoming);
      setLatestCodes(latest);
    };

    generateCodes();
  }, [totpCode, secretKey]);

  return { upcomingCodes, latestCodes };
}
