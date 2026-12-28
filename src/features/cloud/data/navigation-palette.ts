import type { NavigationBadgeTone } from "@/features/cloud/types/navigation";

// One semantic palette for the header and footer; soft icon backgrounds use the same hues.
export const navigationBadgeClasses: Record<NavigationBadgeTone, string> = {
  new: "bg-[#F04D23] text-cloud-navy",
  popular: "bg-octalve-orange text-cloud-navy",
  free: "bg-octalve-red text-white",
  ai: "bg-[#651FFF] text-white",
  secure: "bg-[#16A34A] text-cloud-navy",
  support: "bg-cloud-blue text-white",
};

export const navigationIconClasses: Record<NavigationBadgeTone, string> = {
  new: "bg-orange-50 text-orange-700 group-hover:bg-orange-100",
  popular: "bg-amber-50 text-amber-700 group-hover:bg-amber-100",
  free: "bg-red-50 text-red-700 group-hover:bg-red-100",
  ai: "bg-violet-50 text-violet-700 group-hover:bg-violet-100",
  secure: "bg-green-50 text-green-700 group-hover:bg-green-100",
  support: "bg-blue-50 text-blue-700 group-hover:bg-blue-100",
};
