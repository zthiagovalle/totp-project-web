import { Separator } from "@/components/ui/separator";
import useTotpTimeline from "@/hooks/use-totp-timeline";
import type { TotpCodeTimelineProps } from "@/types";
import CodeList from "./code-list";

export default function CodeTimeline({
  secretKey,
  totpCode,
}: TotpCodeTimelineProps) {
  const { upcomingCodes, latestCodes } = useTotpTimeline({
    secretKey,
    totpCode,
  });

  return (
    <div className="flex w-full flex-col justify-center gap-4 md:flex-row md:gap-6">
      <CodeList title="Latest" codes={latestCodes} variant="orange" />
      <Separator orientation="vertical" className="hidden md:block" />
      <Separator className="md:hidden" />
      <CodeList title="Upcoming" codes={upcomingCodes} variant="blue" />
    </div>
  );
}
