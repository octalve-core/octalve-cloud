import type { NavigationBadge } from "@/features/cloud/types/navigation";
import { navigationBadgeClasses } from "@/features/cloud/data/navigation-palette";
import { cn } from "./cn";

export function HeaderBadge({
  badge,
  compact = false,
}: {
  badge: NavigationBadge;
  compact?: boolean;
}) {
  return (
    <span
      data-nav-badge={badge.tone}
      className={cn(
        "inline-flex shrink-0 items-center rounded-md font-bold uppercase leading-none tracking-[0.04em]",
        navigationBadgeClasses[badge.tone],
        compact ? "px-1.5 py-1 text-[9px]" : "px-2 py-1 text-[10px]",
      )}
    >
      {badge.label}
    </span>
  );
}
