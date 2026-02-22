"use client";

import { useAuth } from "@/hooks/useAuth";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { StarRating } from "@/components/StarRating";
import { EmptyState } from "@/components/EmptyState";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { getInitials, formatDate } from "@backend/utils";
import { Pencil, Package, Star, Bookmark } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import type { User } from "@backend/types";

export default function ProfilePage() {
  const { user: sessionUser, isLoading: authLoading } = useAuth();
  const [editing, setEditing] = useState(false);
  const queryClient = useQueryClient();

  const { data: user, isLoading } = useQuery<User>({
    queryKey: ["me"],
    queryFn: () => fetch("/api/users/me").then((r) => r.json()),
    enabled: !!sessionUser,
  });

  const mutation = useMutation({
    mutationFn: (body: Partial<User>) =>
      fetch("/api/users/me", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      }).then((r) => {
        if (!r.ok) throw new Error("Failed to update profile");
        return r.json();
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["me"] });
      setEditing(false);
      toast.success("Profile updated");
    },
    onError: () => toast.error("Failed to update profile"),
  });

  if (authLoading || isLoading) return <LoadingSpinner className="min-h-screen" />;
  if (!user) return null;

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
              {editing ? (
                <EditForm
                  user={user}
                  onSave={(data) => mutation.mutate(data)}
                  onCancel={() => setEditing(false)}
                  isPending={mutation.isPending}
                />
              ) : (
                <>
                  <div className="flex items-center justify-center gap-2 sm:justify-start">
                    <h1 className="text-2xl font-bold">{user.display_name}</h1>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setEditing(true)}
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                  </div>
                  <p className="text-sm text-muted-foreground">{user.email}</p>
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
                </>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="listings" className="mt-6">
        <TabsList>
          <TabsTrigger value="listings">
            <Package className="mr-1.5 h-4 w-4" />
            My Listings
          </TabsTrigger>
          <TabsTrigger value="reviews">
            <Star className="mr-1.5 h-4 w-4" />
            Reviews
          </TabsTrigger>
          <TabsTrigger value="saved">
            <Bookmark className="mr-1.5 h-4 w-4" />
            Saved
          </TabsTrigger>
        </TabsList>

        <TabsContent value="listings" className="mt-4">
          <EmptyState
            title="No listings yet"
            description="Your listings will appear here when you create one."
          />
        </TabsContent>
        <TabsContent value="reviews" className="mt-4">
          <EmptyState
            title="No reviews yet"
            description="Reviews from other users will appear here."
          />
        </TabsContent>
        <TabsContent value="saved" className="mt-4">
          <EmptyState
            title="No saved items"
            description="Items you bookmark will appear here."
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}

function EditForm({
  user,
  onSave,
  onCancel,
  isPending,
}: {
  user: User;
  onSave: (data: Partial<User>) => void;
  onCancel: () => void;
  isPending: boolean;
}) {
  const [displayName, setDisplayName] = useState(user.display_name);
  const [bio, setBio] = useState(user.bio);
  const [campusArea, setCampusArea] = useState(user.campus_area);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSave({
          display_name: displayName,
          bio,
          campus_area: campusArea,
        });
      }}
      className="w-full space-y-4"
    >
      <div>
        <Label htmlFor="displayName">Display Name</Label>
        <Input
          id="displayName"
          value={displayName}
          onChange={(e) => setDisplayName(e.target.value)}
          maxLength={50}
          minLength={2}
          required
        />
      </div>
      <div>
        <Label htmlFor="bio">Bio</Label>
        <Textarea
          id="bio"
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          maxLength={500}
          rows={3}
          placeholder="Tell other students about yourself..."
        />
      </div>
      <div>
        <Label htmlFor="campusArea">Campus Area</Label>
        <Input
          id="campusArea"
          value={campusArea}
          onChange={(e) => setCampusArea(e.target.value)}
          maxLength={100}
          placeholder="e.g. UV Phase 1, Northside"
        />
      </div>
      <div className="flex gap-2">
        <Button type="submit" disabled={isPending}>
          {isPending ? "Saving..." : "Save"}
        </Button>
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
