import { Avatar } from "@/components/ui/Avatar";
import { Card } from "@/components/ui/Card";
import { formatDate } from "@/lib/format";
import type { Review } from "../types";

export function ReviewCard({ review }: { review: Review }) {
  if (review.status !== "published") return null;
  return <Card className="space-y-3 p-5">
    <div className="flex items-center gap-3"><Avatar name={review.author.fullName} src={review.author.avatarUrl} />
      <h3 className="font-semibold">{review.author.fullName}</h3></div>
    <p>Note · {review.rating} / 5</p>
    <blockquote>{review.comment}</blockquote>
    <footer className="text-sm text-stone-700">
      <time dateTime={review.date}>{formatDate(new Date(review.date))}</time>{review.context && ` · ${review.context}`}
    </footer>
  </Card>;
}
