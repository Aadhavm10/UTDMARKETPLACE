"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { StarRating } from "./StarRating";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";

interface ReviewFormProps {
  listingId: string;
  revieweeId: string;
  onSuccess?: () => void;
}

export function ReviewForm({ listingId, revieweeId, onSuccess }: ReviewFormProps) {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");

  const mutation = useMutation({
    mutationFn: async () => {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          listing_id: listingId,
          reviewee_id: revieweeId,
          rating,
          comment: comment || undefined,
        }),
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error);
      }
      return res.json();
    },
    onSuccess: () => {
      toast.success("Review submitted!");
      onSuccess?.();
    },
    onError: (err) => toast.error(err.message || "Failed to submit review"),
  });

  return (
    <div className="space-y-4 rounded-lg border p-4">
      <h3 className="font-semibold">Leave a Review</h3>
      <div>
        <StarRating rating={rating} interactive onChange={setRating} />
      </div>
      <Textarea
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder="Share your experience (optional)"
        maxLength={500}
        rows={3}
      />
      <Button
        onClick={() => mutation.mutate()}
        disabled={rating === 0 || mutation.isPending}
      >
        {mutation.isPending ? "Submitting..." : "Submit Review"}
      </Button>
    </div>
  );
}
