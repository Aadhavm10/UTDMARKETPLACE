"use client";

import { useQuery } from "@tanstack/react-query";
import { ListingCard } from "@/components/ListingCard";
import { EmptyState } from "@/components/EmptyState";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { Bookmark } from "lucide-react";
import type { ListingCardData } from "@backend/types";

export default function SavedPage() {
  const { data: listings, isLoading } = useQuery<ListingCardData[]>({
    queryKey: ["saved"],
    queryFn: () => fetch("/api/saved").then((r) => r.json()),
  });

  if (isLoading) return <LoadingSpinner className="min-h-screen" />;

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <h1 className="mb-6 text-2xl font-bold">Saved Items</h1>
      {!listings?.length ? (
        <EmptyState
          icon={<Bookmark className="h-12 w-12" />}
          title="No saved items"
          description="Items you bookmark will appear here."
        />
      ) : (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {listings.map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      )}
    </div>
  );
}
