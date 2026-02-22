import Link from "next/link";
import Image from "next/image";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ConditionBadge } from "./ConditionBadge";
import { formatPrice, formatRelativeDate, getInitials, truncate } from "@backend/utils";
import type { ListingCardData } from "@backend/types";

export function ListingCard({ listing }: { listing: ListingCardData }) {
  return (
    <Link href={`/listings/${listing.id}`}>
      <Card className="group overflow-hidden transition-shadow hover:shadow-md">
        <div className="relative aspect-square bg-muted">
          {listing.thumbnail ? (
            <Image
              src={listing.thumbnail}
              alt={listing.title}
              fill
              className="object-cover transition-transform group-hover:scale-105"
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-muted-foreground">
              No image
            </div>
          )}
          <div className="absolute left-2 top-2">
            <ConditionBadge condition={listing.condition} />
          </div>
        </div>
        <div className="p-3">
          <p className="line-clamp-2 text-sm font-medium leading-tight">
            {truncate(listing.title, 60)}
          </p>
          <p className="mt-1 text-lg font-bold text-primary">
            {formatPrice(listing.price)}
          </p>
          <div className="mt-2 flex items-center gap-2">
            <Avatar className="h-5 w-5">
              <AvatarImage
                src={listing.seller.avatar_url ?? undefined}
                alt={listing.seller.display_name}
              />
              <AvatarFallback className="text-[10px]">
                {getInitials(listing.seller.display_name)}
              </AvatarFallback>
            </Avatar>
            <span className="truncate text-xs text-muted-foreground">
              {listing.seller.display_name}
            </span>
            <span className="ml-auto shrink-0 text-xs text-muted-foreground">
              {formatRelativeDate(listing.created_at)}
            </span>
          </div>
        </div>
      </Card>
    </Link>
  );
}
