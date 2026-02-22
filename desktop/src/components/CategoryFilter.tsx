"use client";

import { Button } from "@/components/ui/button";
import { CATEGORIES } from "@backend/constants";
import type { ListingCategory } from "@backend/types";
import { cn } from "@/lib/utils";

interface CategoryFilterProps {
  selected: ListingCategory | null;
  onChange: (category: ListingCategory | null) => void;
}

export function CategoryFilter({ selected, onChange }: CategoryFilterProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
      <Button
        variant={selected === null ? "default" : "outline"}
        size="sm"
        onClick={() => onChange(null)}
        className="shrink-0"
      >
        All
      </Button>
      {CATEGORIES.map((cat) => (
        <Button
          key={cat.value}
          variant={selected === cat.value ? "default" : "outline"}
          size="sm"
          onClick={() => onChange(selected === cat.value ? null : cat.value)}
          className={cn("shrink-0")}
        >
          {cat.label}
        </Button>
      ))}
    </div>
  );
}
