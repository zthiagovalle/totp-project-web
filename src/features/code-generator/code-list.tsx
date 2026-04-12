import { Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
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
  "skeleton-1",
  "skeleton-2",
  "skeleton-3",
  "skeleton-4",
  "skeleton-5",
];

const variantStyles = {
  orange: "bg-orange-100 text-orange-700 border-orange-200",
  blue: "bg-blue-100 text-blue-700 border-blue-200",
} as const;

export default function CodeList({ title, codes, variant }: TotpCodeListProps) {
  return (
    <div className="flex flex-1 flex-col items-center gap-4">
      <h3 className="text-lg font-semibold">{title}</h3>
      <ul className="flex flex-col gap-3">
        {codes.length > 0
          ? codes.map((item) => (
              <li key={item.code} className="flex items-center gap-3">
                <Badge variant="outline" className={variantStyles[variant]}>
                  {item.code}
                </Badge>
                <span className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="size-4" />
                  {formatTime(item.start)} - {formatTime(item.end)}
                </span>
              </li>
            ))
          : SKELETON_KEYS.map((key) => (
              <li key={key} className="flex items-center gap-3">
                <Skeleton className="h-6 w-20 rounded-md" />
                <Skeleton className="h-4 w-40" />
              </li>
            ))}
      </ul>
    </div>
  );
}
