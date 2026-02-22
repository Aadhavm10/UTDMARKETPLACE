"use client";

import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useState } from "react";

interface SaveButtonProps {
  listingId: string;
  initialSaved: boolean;
}

export function SaveButton({ listingId, initialSaved }: SaveButtonProps) {
  const [saved, setSaved] = useState(initialSaved);
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async () => {
      if (saved) {
        const res = await fetch(`/api/saved/${listingId}`, { method: "DELETE" });
        if (!res.ok) throw new Error();
      } else {
        const res = await fetch("/api/saved", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ listing_id: listingId }),
        });
        if (!res.ok) throw new Error();
      }
    },
    onMutate: () => setSaved((s) => !s),
    onError: () => {
      setSaved((s) => !s);
      toast.error("Failed to update saved items");
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["saved"] });
    },
  });

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={() => mutation.mutate()}
      disabled={mutation.isPending}
    >
      <Heart
        className={cn(
          "h-5 w-5 transition-colors",
          saved && "fill-red-500 text-red-500"
        )}
      />
    </Button>
  );
}
