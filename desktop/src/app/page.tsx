"use client";

import { useState } from "react";
import { useListings } from "@/hooks/useListings";
import { SearchBar } from "@/components/SearchBar";
import { CategoryFilter } from "@/components/CategoryFilter";
import { SortDropdown } from "@/components/SortDropdown";
import { ListingGrid } from "@/components/ListingGrid";
import type { ListingCategory } from "@backend/types";

export default function Home() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<ListingCategory | null>(null);
  const [sort, setSort] = useState<"newest" | "price_asc" | "price_desc">("newest");

  const {
    data,
    isLoading,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
  } = useListings({
    category,
    q: search || undefined,
    sort,
  });

  const listings = data?.pages.flatMap((page) => page.data) ?? [];

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <div className="space-y-4">
        <SearchBar value={search} onChange={setSearch} />
        <CategoryFilter selected={category} onChange={setCategory} />
        <div className="flex justify-end">
          <SortDropdown value={sort} onChange={setSort} />
        </div>
      </div>

      <div className="mt-6">
        <ListingGrid
          listings={listings}
          isLoading={isLoading}
          isFetchingNextPage={isFetchingNextPage}
          hasNextPage={hasNextPage ?? false}
          fetchNextPage={fetchNextPage}
        />
      </div>
    </div>
  );
}
