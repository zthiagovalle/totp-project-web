import { Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import type { TotpCodeListProps } from "@/types";

function formatTime(timestamp: Date): string {
  return timestamp.toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

const SKELETON_KEYS = [
  "skeleton-a",
  "skeleton-b",
  "skeleton-c",
  "skeleton-d",
  "skeleton-e",
];

const variantStyles = {
  orange: "bg-secondary/15 text-secondary border-secondary/30",
  blue: "bg-primary/10 text-primary border-primary/20",
} as const;

export default function CodeList({ title, codes, variant }: TotpCodeListProps) {
  return (
    <Card className="flex-1 overflow-hidden rounded-2xl shadow-md">
      <CardHeader className="pb-2 pt-4 px-4 md:px-6">
        <CardTitle className="text-base font-semibold">{title}</CardTitle>
      </CardHeader>
      <CardContent className="px-4 pb-4 md:px-6">
        <ul className="flex flex-col gap-3">
          {codes.length > 0
            ? codes.map((item) => (
                <li key={item.code} className="flex items-center gap-3">
                  <Badge
                    variant="outline"
                    className={`font-mono tabular-nums ${variantStyles[variant]}`}
                  >
                    {item.code}
                  </Badge>
                  <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <Clock className="size-3.5" />
                    {formatTime(item.start)} – {formatTime(item.end)}
                  </span>
                </li>
              ))
            : SKELETON_KEYS.map((key) => (
                <li key={key} className="flex items-center gap-3">
                  <Skeleton className="size-6 rounded-md" />
                  <Skeleton className="h-4 w-32" />
                </li>
              ))}
        </ul>
      </CardContent>
    </Card>
  );
}
