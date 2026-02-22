"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
import type { ListingCardData, ListingCategory, PaginatedResponse } from "@backend/types";

interface UseListingsParams {
  category?: ListingCategory | null;
  q?: string;
  sort?: "newest" | "price_asc" | "price_desc";
}

export function useListings({ category, q, sort = "newest" }: UseListingsParams = {}) {
  return useInfiniteQuery<PaginatedResponse<ListingCardData>>({
    queryKey: ["listings", { category, q, sort }],
    queryFn: async ({ pageParam }) => {
      const params = new URLSearchParams();
      if (category) params.set("category", category);
      if (q) params.set("q", q);
      if (sort) params.set("sort", sort);
      if (pageParam) params.set("cursor", pageParam as string);

      const res = await fetch(`/api/listings?${params}`);
      if (!res.ok) throw new Error("Failed to fetch listings");
      return res.json();
    },
    initialPageParam: null as string | null,
    getNextPageParam: (lastPage) => lastPage.nextCursor,
  });
}
