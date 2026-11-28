import { Badge } from "@/components/ui/Badge";
import { listingStatusLabels, type ListingStatus } from "../types";

const tones = { available: "accent", reserved: "warning", unavailable: "neutral" } as const;

export function ListingStatusBadge({ status }: { status: ListingStatus }) {
  return <Badge tone={tones[status]}>{listingStatusLabels[status]}</Badge>;
}
