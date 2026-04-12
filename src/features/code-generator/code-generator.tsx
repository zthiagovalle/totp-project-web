import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";
import { useDebounce } from "use-debounce";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Progress,
  ProgressIndicator,
  ProgressTrack,
} from "@/components/ui/progress";
import useTotp from "@/hooks/use-totp";
import type { TotpCodeGeneratorProps } from "@/types";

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

  return (
    <div className="flex w-full flex-col items-center gap-4">
      <Card className="w-full max-w-md">
        <CardContent className="flex flex-col items-center gap-3 pt-4">
          <div className="flex flex-col items-center gap-1.5">
            <Label className="text-sm text-muted-foreground">TOTP Code</Label>
            <div className="flex items-center gap-2">
              <code className="rounded-md bg-muted px-4 py-2 font-mono text-2xl tracking-widest">
                {totpCode || "------"}
              </code>
              <Button
                variant="outline"
                size="icon"
                onClick={handleCopy}
                disabled={!totpCode}
                aria-label="Copy TOTP code"
              >
                {copied ? (
                  <Check className="size-4" />
                ) : (
                  <Copy className="size-4" />
                )}
              </Button>
            </div>
          </div>

          <p className="text-sm text-muted-foreground">
            New code in: {timeLeft}s
          </p>

          <Progress value={progressValue} className="w-full max-w-[200px]">
            <ProgressTrack>
              <ProgressIndicator
                className={timeLeft < 10 ? "bg-destructive" : "bg-primary"}
              />
            </ProgressTrack>
          </Progress>
        </CardContent>
      </Card>

      <div className="w-full max-w-md space-y-2">
        <div className="space-y-1">
          <Label htmlFor="secret-key">Secret Key</Label>
          <Input
            id="secret-key"
            placeholder="Enter your secret key"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            maxLength={32}
            aria-invalid={hasInvalidSecretKey}
            className="h-10"
          />
          {hasInvalidSecretKey ? (
            <p className="text-sm text-destructive">Invalid Secret Key</p>
          ) : (
            <p className="text-sm text-muted-foreground">
              Never share your secret key.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
