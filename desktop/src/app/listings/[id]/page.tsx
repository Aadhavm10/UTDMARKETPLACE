"use client";

import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { ImageGallery } from "@/components/ImageGallery";
import { UserCard } from "@/components/UserCard";
import { SaveButton } from "@/components/SaveButton";
import { ConditionBadge } from "@/components/ConditionBadge";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { EmptyState } from "@/components/EmptyState";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useAuth } from "@/hooks/useAuth";
import { formatPrice, formatRelativeDate } from "@backend/utils";
import { CATEGORIES } from "@backend/constants";
import type { ListingWithSeller } from "@backend/types";
import { MessageSquare, Pencil, Eye, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function ListingDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const router = useRouter();

  const { data: listing, isLoading } = useQuery<ListingWithSeller>({
    queryKey: ["listing", id],
    queryFn: () => fetch(`/api/listings/${id}`).then((r) => r.json()),
  });

  if (isLoading) return <LoadingSpinner className="min-h-screen" />;
  if (!listing?.id) return <EmptyState title="Listing not found" className="min-h-screen" />;

  const isOwner = user?.id === listing.seller_id;
  const isSold = listing.status === "sold";
  const categoryLabel = CATEGORIES.find((c) => c.value === listing.category)?.label;

  return (
    <div className="mx-auto max-w-5xl px-4 py-6">
      <Button variant="ghost" size="sm" onClick={() => router.back()} className="mb-4">
        <ArrowLeft className="mr-1 h-4 w-4" />
        Back
      </Button>

      <div className="grid gap-8 lg:grid-cols-[1fr,380px]">
        <div>
          <ImageGallery images={listing.images ?? []} sold={isSold} />
        </div>

        <div className="space-y-6">
          <div>
            <h1 className="text-2xl font-bold">{listing.title}</h1>
            <p className="mt-2 text-3xl font-bold text-primary">
              {formatPrice(listing.price)}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <ConditionBadge condition={listing.condition} />
              {categoryLabel && <Badge variant="secondary">{categoryLabel}</Badge>}
              {listing.is_negotiable && <Badge variant="outline">Negotiable</Badge>}
              {listing.is_trade && <Badge variant="outline">Open to Trades</Badge>}
              {listing.course_number && (
                <Badge variant="outline">{listing.course_number}</Badge>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>Posted {formatRelativeDate(listing.created_at)}</span>
            <span className="flex items-center gap-1">
              <Eye className="h-3.5 w-3.5" />
              {listing.view_count} views
            </span>
          </div>

          <Separator />

          <div>
            <h3 className="mb-2 font-semibold">Description</h3>
            <p className="whitespace-pre-wrap text-sm leading-relaxed text-muted-foreground">
              {listing.description}
            </p>
          </div>

          <Separator />

          <div>
            <h3 className="mb-2 font-semibold">Seller</h3>
            <UserCard user={listing.seller} />
          </div>

          <div className="flex gap-2">
            {isOwner ? (
              <>
                <Button asChild className="flex-1">
                  <Link href={`/listings/${id}/edit`}>
                    <Pencil className="mr-2 h-4 w-4" />
                    Edit Listing
                  </Link>
                </Button>
              </>
            ) : (
              <>
                <Button className="flex-1" disabled={isSold}>
                  <MessageSquare className="mr-2 h-4 w-4" />
                  {isSold ? "Listing Sold" : "Message Seller"}
                </Button>
                <SaveButton
                  listingId={listing.id}
                  initialSaved={listing.is_saved ?? false}
                />
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
