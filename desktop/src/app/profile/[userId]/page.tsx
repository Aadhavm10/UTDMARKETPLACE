"use client";

import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { StarRating } from "@/components/StarRating";
import { EmptyState } from "@/components/EmptyState";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { getInitials, formatDate } from "@backend/utils";
import type { PublicUser } from "@backend/types";
import { Package, Star } from "lucide-react";

export default function PublicProfilePage() {
  const { userId } = useParams<{ userId: string }>();

  const { data, isLoading } = useQuery<{ user: PublicUser; listings: unknown[] }>({
    queryKey: ["user", userId],
    queryFn: () => fetch(`/api/users/${userId}`).then((r) => r.json()),
  });

  if (isLoading) return <LoadingSpinner className="min-h-screen" />;
  if (!data?.user) {
    return (
      <EmptyState title="User not found" className="min-h-screen" />
    );
  }

  const { user } = data;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
            <Avatar className="h-24 w-24">
              <AvatarImage src={user.avatar_url ?? undefined} alt={user.display_name} />
              <AvatarFallback className="text-2xl">
                {getInitials(user.display_name)}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 text-center sm:text-left">
              <h1 className="text-2xl font-bold">{user.display_name}</h1>
              {user.bio && <p className="mt-2">{user.bio}</p>}
              {user.campus_area && (
                <p className="mt-1 text-sm text-muted-foreground">
                  {user.campus_area}
                </p>
              )}
              <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <StarRating rating={user.avg_rating} size="sm" />
                  <span>
                    {user.avg_rating.toFixed(1)} ({user.review_count})
                  </span>
                </div>
                <span>{user.listing_count} listings</span>
                <span>Joined {formatDate(user.created_at)}</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="listings" className="mt-6">
        <TabsList>
          <TabsTrigger value="listings">
            <Package className="mr-1.5 h-4 w-4" />
            Listings
          </TabsTrigger>
          <TabsTrigger value="reviews">
            <Star className="mr-1.5 h-4 w-4" />
            Reviews
          </TabsTrigger>
        </TabsList>

        <TabsContent value="listings" className="mt-4">
          <EmptyState title="No active listings" />
        </TabsContent>
        <TabsContent value="reviews" className="mt-4">
          <EmptyState title="No reviews yet" />
        </TabsContent>
      </Tabs>
    </div>
  );
}
