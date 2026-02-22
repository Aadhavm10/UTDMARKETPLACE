import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { StarRating } from "./StarRating";
import { getInitials, formatRelativeDate } from "@backend/utils";
import type { Review } from "@backend/types";

export function ReviewCard({ review }: { review: Review & { reviewer?: { display_name: string; avatar_url: string | null } } }) {
  return (
    <div className="space-y-2 rounded-lg border p-4">
      <div className="flex items-center gap-3">
        <Avatar className="h-8 w-8">
          <AvatarImage src={review.reviewer?.avatar_url ?? undefined} />
          <AvatarFallback className="text-xs">
            {getInitials(review.reviewer?.display_name ?? "U")}
          </AvatarFallback>
        </Avatar>
        <div>
          <p className="text-sm font-medium">
            {review.reviewer?.display_name ?? "Unknown"}
          </p>
          <div className="flex items-center gap-2">
            <StarRating rating={review.rating} size="sm" />
            <span className="text-xs text-muted-foreground">
              {formatRelativeDate(review.created_at)}
            </span>
          </div>
        </div>
      </div>
      {review.comment && (
        <p className="text-sm text-muted-foreground">{review.comment}</p>
      )}
    </div>
  );
}
