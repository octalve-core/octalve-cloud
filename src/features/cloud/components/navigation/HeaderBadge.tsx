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
        "inline-block shrink-0 whitespace-nowrap rounded-[4px] font-bold uppercase tracking-[0.05em]",
        navigationBadgeClasses[badge.tone],
        compact ? "px-[5px] py-[2px] text-[10px] leading-[10px]" : "px-1.5 py-[2px] text-[10px] leading-3",
      )}
    >
      {badge.label}
    </span>
  );
}
