export type PageData<T> = { items: T[]; totalPages: number };
export interface Experience {
  id: string;
  firstParticipantId: string;
  secondParticipantId: string;
  startDate: string;
  endDate: string;
  status: "PENDING_CONFIRMATION" | "CONFIRMED" | "COMPLETED" | "CANCELLED";
  firstConfirmedAt: string | null;
  secondConfirmedAt: string | null;
  firstCompletedAt: string | null;
  secondCompletedAt: string | null;
}
export interface PublicReview {
  id: string;
  rating: 1 | 2 | 3 | 4 | 5;
  comment: string | null;
  createdAt: string;
}
export interface MemberReview extends PublicReview {
  experienceId: string;
  status: "PENDING" | "PUBLISHED" | "HIDDEN";
}
export interface PublicReviews {
  reviews: PageData<PublicReview>;
  summary: { averageRating: number | null; totalPublishedReviews: number };
}
export function pageIndex(raw: unknown) {
  return typeof raw === "string" && /^\d{1,6}$/.test(raw) ? Number(raw) : 0;
}
