import { CheckCircle2, Info, XCircle } from "lucide-react";
import { useState } from "react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import checkIfTotpExisted from "@/lib/check-if-totp-existed";
import type { TotpHistoryResult } from "@/types";

const PERIOD_OPTIONS = [
  { label: "1 day", value: "1" },
  { label: "3 days", value: "3" },
  { label: "5 days", value: "5" },
  { label: "7 days", value: "7" },
];

export default function HistoryChecker() {
  const [secretKey, setSecretKey] = useState("");
  const [totpCode, setTotpCode] = useState("");
  const [selectedPeriod, setSelectedPeriod] = useState("1");
  const [result, setResult] = useState<TotpHistoryResult | null>(null);
  const [hasInvalidSecretKey, setHasInvalidSecretKey] = useState(false);
  const [isInProgress, setIsInProgress] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    setHasInvalidSecretKey(false);
    e.preventDefault();
    setIsInProgress(true);
    try {
      const checkResult = await checkIfTotpExisted(
        secretKey,
        totpCode,
        Number(selectedPeriod),
      );
      setResult(checkResult);
    } catch {
      setHasInvalidSecretKey(true);
      return;
    } finally {
      setIsInProgress(false);
    }
  };

  const handleTotpCodeInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const totpCodeValue = e.target.value.replace(/\D+/, "");
    setTotpCode(totpCodeValue);
  };

  const getAlertIcon = () => {
    if (!result) return <Info className="size-10" />;
    if (result.found)
      return <CheckCircle2 className="size-10 text-green-600" />;
    return <XCircle className="size-10 text-destructive" />;
  };

  return (
    <div className="flex w-full flex-col items-center gap-4">
      <Card className="w-full max-w-md">
        <CardContent className="pt-4">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="space-y-1">
              <Label htmlFor="hc-secret-key">Secret Key</Label>
              <Input
                id="hc-secret-key"
                name="secretKey"
                placeholder="Enter your secret key"
                maxLength={32}
                value={secretKey}
                onChange={(e) => setSecretKey(e.target.value)}
                disabled={isInProgress}
                aria-invalid={hasInvalidSecretKey}
                className="h-10"
              />
              {hasInvalidSecretKey && (
                <p className="text-sm text-destructive">Invalid Secret Key</p>
              )}
            </div>

            <div className="space-y-1">
              <Label htmlFor="hc-totp-code">TOTP Code</Label>
              <Input
                id="hc-totp-code"
                name="totpCode"
                placeholder="Enter your TOTP code"
                maxLength={6}
                value={totpCode}
                onChange={handleTotpCodeInput}
                disabled={isInProgress}
                className="h-10"
              />
            </div>

            <div className="space-y-1">
              <Label>Period (Days)</Label>
              <Select
                value={selectedPeriod}
                onValueChange={setSelectedPeriod}
                disabled={isInProgress}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select period" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {PERIOD_OPTIONS.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>

            <Button
              type="submit"
              size="lg"
              className="w-full"
              disabled={isInProgress}
            >
              {isInProgress ? "Checking..." : "Check"}
            </Button>
          </form>
        </CardContent>
      </Card>

      <Alert className="max-w-md">
        {getAlertIcon()}
        <AlertTitle>Result</AlertTitle>
        <AlertDescription>
          {result ? (
            result.found ? (
              <>
                Found on {result.date}
                <br />
                valid from {result.timeStart} to {result.timeEnd}
              </>
            ) : (
              "Not found in the period."
            )
          ) : (
            "Submit to check."
          )}
        </AlertDescription>
      </Alert>
    </div>
  );
}
