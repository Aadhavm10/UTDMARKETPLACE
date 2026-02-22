"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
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
import { ImageUploader } from "@/components/ImageUploader";
import { CATEGORIES, CONDITIONS } from "@backend/constants";
import { toast } from "sonner";

interface UploadedImage {
  id: string;
  image_url: string;
  thumbnail_url: string;
  isUploading?: boolean;
  preview?: string;
}

export default function CreateListingPage() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [images, setImages] = useState<UploadedImage[]>([]);
  const [isFree, setIsFree] = useState(false);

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const uploadedImages = images.filter((i) => !i.isUploading);

    if (uploadedImages.length === 0) {
      toast.error("Please add at least one image");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/listings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          price: isFree ? 0 : Number(form.price),
          image_ids: uploadedImages.map((i) => i.id),
        }),
      });

      if (!res.ok) {
        const err = await res.json();
        toast.error(err.error || "Failed to create listing");
        return;
      }

      const listing = await res.json();
      toast.success("Listing created!");
      router.push(`/listings/${listing.id}`);
    } catch {
      toast.error("Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <Card>
        <CardHeader>
          <CardTitle>Create a Listing</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Label>Photos</Label>
              <div className="mt-2">
                <ImageUploader images={images} onChange={setImages} />
              </div>
            </div>

            <div>
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="What are you selling?"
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
                placeholder="Describe your item, condition, and any details buyers should know..."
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
                  required
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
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
                  required
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select condition" />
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
              <div className="flex items-center gap-3">
                <Input
                  id="price"
                  type="number"
                  value={isFree ? "0" : form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                  min={0}
                  max={99999.99}
                  step={0.01}
                  disabled={isFree}
                  placeholder="0.00"
                  required
                  className="max-w-[150px]"
                />
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={isFree}
                    onChange={(e) => setIsFree(e.target.checked)}
                    className="h-4 w-4 rounded border"
                  />
                  Free
                </label>
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={form.is_negotiable}
                  onChange={(e) =>
                    setForm({ ...form, is_negotiable: e.target.checked })
                  }
                  className="h-4 w-4 rounded border"
                />
                Price is negotiable
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={form.is_trade}
                  onChange={(e) =>
                    setForm({ ...form, is_trade: e.target.checked })
                  }
                  className="h-4 w-4 rounded border"
                />
                Open to trades
              </label>
            </div>

            {form.category === "textbooks" && (
              <div>
                <Label htmlFor="course_number">Course Number</Label>
                <Input
                  id="course_number"
                  value={form.course_number}
                  onChange={(e) =>
                    setForm({ ...form, course_number: e.target.value })
                  }
                  placeholder="e.g. CS 3345"
                  maxLength={20}
                />
              </div>
            )}

            <Button
              type="submit"
              className="w-full"
              size="lg"
              disabled={submitting || images.some((i) => i.isUploading)}
            >
              {submitting ? "Creating..." : "Create Listing"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
