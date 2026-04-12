import { useCallback, useEffect, useState } from "react";
import generateTotpCode from "../features/generateTotpCode";
import type { UseTotpReturn } from "../types";

export default function useTotp(secretKey: string): UseTotpReturn {
  const [totpCode, setTotpCode] = useState("");
  const [timeLeft, setTimeLeft] = useState(30);
  const [hasInvalidSecretKey, setHasInvalidSecretKey] = useState(false);

  const generateCode = useCallback(async () => {
    if (!secretKey) return;

    try {
      const { otp, expires } = await generateTotpCode(secretKey);
      setTotpCode(otp);
      setHasInvalidSecretKey(false);

      const initialTimeLeft = Math.ceil((expires - Date.now()) / 1000);
      setTimeLeft(initialTimeLeft > 0 ? initialTimeLeft : 30);
    } catch {
      setTotpCode("");
      setTimeLeft(0);
      setHasInvalidSecretKey(true);
    }
  }, [secretKey]);

  useEffect(() => {
    setHasInvalidSecretKey(false);
  }, []);

  useEffect(() => {
    if (!secretKey || hasInvalidSecretKey) {
      setTimeLeft(0);
      setTotpCode("");
      return;
    }

    generateCode();

    const interval = setInterval(() => {
      setTimeLeft((prevTimeLeft) => {
        if (prevTimeLeft <= 1 && !hasInvalidSecretKey) {
          generateCode();
          return 30;
        }
        return prevTimeLeft - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [secretKey, generateCode, hasInvalidSecretKey]);

  return { totpCode, timeLeft, hasInvalidSecretKey };
}
