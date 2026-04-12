export interface TotpCodeItem {
  code: string;
  start: Date;
  end: Date;
}

export interface TotpHistoryResult {
  found: boolean;
  date?: string;
  timeStart?: string;
  timeEnd?: string;
}

export interface UseTotpReturn {
  totpCode: string;
  timeLeft: number;
  hasInvalidSecretKey: boolean;
}

export interface UseTotpTimelineReturn {
  upcomingCodes: TotpCodeItem[];
  latestCodes: TotpCodeItem[];
}

export interface TotpCodeGeneratorProps {
  secretKey: string;
  setSecretKey: (value: string) => void;
  setTotpCode: (value: string) => void;
}

export interface TotpCodeListProps {
  title: string;
  codes: TotpCodeItem[];
  variant: "orange" | "blue";
}

export interface TotpCodeTimelineProps {
  secretKey: string;
  totpCode: string;
}
