import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";
import { useDebounce } from "use-debounce";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import useTotp from "@/hooks/use-totp";
import type { TotpCodeGeneratorProps } from "@/types";

function CircularProgress({
  value,
  max,
  timeLeft,
}: {
  value: number;
  max: number;
  timeLeft: number;
}) {
  const radius = 44;
  const stroke = 3;
  const normalizedRadius = radius - stroke;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (value / max) * circumference;
  const isDanger = timeLeft < 10;

  return (
    <svg
      className="-rotate-90"
      width={radius * 2}
      height={radius * 2}
      viewBox={`0 0 ${radius * 2} ${radius * 2}`}
      aria-hidden="true"
    >
      <circle
        className="stroke-timer-track"
        fill="none"
        strokeWidth={stroke}
        r={normalizedRadius}
        cx={radius}
        cy={radius}
      />
      <circle
        className={`transition-all duration-1000 ease-linear ${isDanger ? "stroke-timer-danger" : "stroke-timer-fill"}`}
        fill="none"
        strokeWidth={stroke + 1.5}
        strokeDasharray={circumference}
        strokeDashoffset={strokeDashoffset}
        strokeLinecap="round"
        r={normalizedRadius}
        cx={radius}
        cy={radius}
      />
    </svg>
  );
}

function DigitBox({ char }: { char: string }) {
  return (
    <span className="flex size-12 items-center justify-center rounded-lg bg-primary/10 font-mono text-2xl font-bold text-primary md:size-14 md:text-3xl">
      {char}
    </span>
  );
}

export default function CodeGenerator({
  secretKey,
  setSecretKey,
  setTotpCode,
}: TotpCodeGeneratorProps) {
  const { totpCode, timeLeft, hasInvalidSecretKey } = useTotp(secretKey);
  const [inputValue, setInputValue] = useState(secretKey);
  const [copied, setCopied] = useState(false);
  const debouncedValue = useDebounce(inputValue, 300)[0];

  useEffect(() => {
    if (debouncedValue !== secretKey) {
      setSecretKey(debouncedValue);
    }
  }, [debouncedValue, secretKey, setSecretKey]);

  useEffect(() => {
    setTotpCode(totpCode);
  }, [totpCode, setTotpCode]);

  const handleCopy = async () => {
    if (!totpCode) return;
    await navigator.clipboard.writeText(totpCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const progressValue = (timeLeft / 30) * 100;

  const d0 = totpCode ? totpCode[0] : "-";
  const d1 = totpCode ? totpCode[1] : "-";
  const d2 = totpCode ? totpCode[2] : "-";
  const d3 = totpCode ? totpCode[3] : "-";
  const d4 = totpCode ? totpCode[4] : "-";
  const d5 = totpCode ? totpCode[5] : "-";

  return (
    <div className="flex w-full flex-col items-center gap-5">
      <Card className="w-full max-w-lg overflow-hidden rounded-2xl shadow-md">
        <CardHeader className="pb-2 pt-5 px-6">
          <CardTitle className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            TOTP Code
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-5 pb-6 px-6">
          <div className="flex flex-col items-center gap-4">
            <div className="relative flex size-24 items-center justify-center">
              <CircularProgress
                value={progressValue}
                max={100}
                timeLeft={timeLeft}
              />
              <span className="absolute text-xl font-bold tabular-nums">
                {timeLeft}s
              </span>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex gap-1.5">
                <DigitBox char={d0} />
                <DigitBox char={d1} />
                <DigitBox char={d2} />
                <DigitBox char={d3} />
                <DigitBox char={d4} />
                <DigitBox char={d5} />
              </div>
              <Button
                variant="outline"
                size="icon"
                onClick={handleCopy}
                disabled={!totpCode}
                aria-label="Copy TOTP code"
                className="size-12 rounded-lg shadow-sm"
              >
                {copied ? (
                  <Check className="size-4 text-accent" />
                ) : (
                  <Copy className="size-4" />
                )}
              </Button>
            </div>
          </div>

          <div className="h-1.5 w-full max-w-xs overflow-hidden rounded-full bg-muted">
            <div
              className={`h-full rounded-full transition-all duration-1000 ease-linear ${timeLeft < 10 ? "bg-destructive" : "bg-primary"}`}
              style={{ width: `${progressValue}%` }}
            />
          </div>
        </CardContent>
      </Card>

      <Card className="w-full max-w-lg overflow-hidden rounded-2xl shadow-md">
        <CardContent className="p-5 md:p-6">
          <div className="flex flex-col gap-2">
            <Label htmlFor="secret-key" className="text-sm font-semibold">
              Secret Key
            </Label>
            <Input
              id="secret-key"
              placeholder="Enter your secret key"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              maxLength={32}
              aria-invalid={hasInvalidSecretKey}
              className="h-11 rounded-xl font-mono"
            />
            {hasInvalidSecretKey ? (
              <p className="text-sm font-medium text-destructive">
                Invalid Secret Key
              </p>
            ) : (
              <p className="text-xs text-muted-foreground">
                Never share your secret key with anyone.
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
