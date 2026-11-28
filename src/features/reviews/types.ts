import type { PublicIdentity } from "@/features/users/types";

export interface Review {
  id: string;
  author: PublicIdentity;
  rating: 1 | 2 | 3 | 4 | 5;
  comment: string;
  date: string;
  status: "published" | "pending" | "hidden";
  context?: string;
}
