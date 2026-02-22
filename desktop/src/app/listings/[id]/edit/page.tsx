"use client";

import { useQuery, useMutation } from "@tanstack/react-query";
import { useParams, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { CATEGORIES, CONDITIONS } from "@backend/constants";
import type { ListingWithSeller } from "@backend/types";
import { toast } from "sonner";

export default function EditListingPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  const { data: listing, isLoading } = useQuery<ListingWithSeller>({
    queryKey: ["listing", id],
    queryFn: () => fetch(`/api/listings/${id}`).then((r) => r.json()),
  });

  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    price: "",
    is_negotiable: false,
    is_trade: false,
    condition: "",
    course_number: "",
  });

  useEffect(() => {
    if (listing) {
      setForm({
        title: listing.title,
        description: listing.description,
        category: listing.category,
        price: String(listing.price),
        is_negotiable: listing.is_negotiable,
        is_trade: listing.is_trade,
        condition: listing.condition,
        course_number: listing.course_number ?? "",
      });
    }
  }, [listing]);

  const mutation = useMutation({
    mutationFn: async (body: Record<string, unknown>) => {
      const res = await fetch(`/api/listings/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error((await res.json()).error);
      return res.json();
    },
    onSuccess: () => {
      toast.success("Listing updated!");
      router.push(`/listings/${id}`);
    },
    onError: (err) => toast.error(err.message || "Failed to update listing"),
  });

  if (isLoading) return <LoadingSpinner className="min-h-screen" />;
  if (!listing) return null;

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <Card>
        <CardHeader>
          <CardTitle>Edit Listing</CardTitle>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              mutation.mutate({
                ...form,
                price: Number(form.price),
                course_number: form.course_number || null,
              });
            }}
            className="space-y-6"
          >
            <div>
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                maxLength={100}
                minLength={3}
                required
              />
            </div>

            <div>
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                maxLength={2000}
                minLength={10}
                rows={4}
                required
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label>Category</Label>
                <Select
                  value={form.category}
                  onValueChange={(v) => setForm({ ...form, category: v })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {CATEGORIES.map((c) => (
                      <SelectItem key={c.value} value={c.value}>
                        {c.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Condition</Label>
                <Select
                  value={form.condition}
                  onValueChange={(v) => setForm({ ...form, condition: v })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {CONDITIONS.map((c) => (
                      <SelectItem key={c.value} value={c.value}>
                        {c.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label htmlFor="price">Price</Label>
              <Input
                id="price"
                type="number"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                min={0}
                max={99999.99}
                step={0.01}
                required
                className="max-w-[150px]"
              />
            </div>

            <div className="flex flex-wrap gap-4">
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={form.is_negotiable}
                  onChange={(e) => setForm({ ...form, is_negotiable: e.target.checked })}
                  className="h-4 w-4 rounded border"
                />
                Price is negotiable
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={form.is_trade}
                  onChange={(e) => setForm({ ...form, is_trade: e.target.checked })}
                  className="h-4 w-4 rounded border"
                />
                Open to trades
              </label>
            </div>

            <div>
              <Label htmlFor="course_number">Course Number (optional)</Label>
              <Input
                id="course_number"
                value={form.course_number}
                onChange={(e) => setForm({ ...form, course_number: e.target.value })}
                placeholder="e.g. CS 3345"
                maxLength={20}
              />
            </div>

            <Button type="submit" className="w-full" disabled={mutation.isPending}>
              {mutation.isPending ? "Saving..." : "Save Changes"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
