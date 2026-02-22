"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { X, ImagePlus, GripVertical } from "lucide-react";
import { MAX_IMAGES } from "@backend/constants";
import imageCompression from "browser-image-compression";
import { toast } from "sonner";

interface UploadedImage {
  id: string;
  image_url: string;
  thumbnail_url: string;
  isUploading?: boolean;
  preview?: string;
}

interface ImageUploaderProps {
  images: UploadedImage[];
  onChange: (images: UploadedImage[]) => void;
}

export function ImageUploader({ images, onChange }: ImageUploaderProps) {
  const [dragIdx, setDragIdx] = useState<number | null>(null);
  const imagesRef = useRef(images);
  useEffect(() => { imagesRef.current = images; }, [images]);

  const handleFiles = useCallback(
    async (files: FileList) => {
      const remaining = MAX_IMAGES - images.length;
      if (remaining <= 0) {
        toast.error(`Maximum ${MAX_IMAGES} images allowed`);
        return;
      }

      const selected = Array.from(files).slice(0, remaining);
      const placeholders: UploadedImage[] = selected.map((file) => ({
        id: crypto.randomUUID(),
        image_url: "",
        thumbnail_url: "",
        isUploading: true,
        preview: URL.createObjectURL(file),
      }));

      const withPlaceholders = [...images, ...placeholders];
      onChange(withPlaceholders);
      imagesRef.current = withPlaceholders;

      for (let i = 0; i < selected.length; i++) {
        try {
          const compressed = await imageCompression(selected[i], {
            maxSizeMB: 1,
            maxWidthOrHeight: 1920,
            useWebWorker: true,
          });

          const formData = new FormData();
          formData.append("file", compressed, selected[i].name);

          const res = await fetch("/api/images/upload", {
            method: "POST",
            body: formData,
          });

          if (!res.ok) throw new Error("Upload failed");
          const data = await res.json();

          const updated = imagesRef.current.map((img) =>
            img.id === placeholders[i].id
              ? { ...data, isUploading: false }
              : img
          );
          onChange(updated);
          imagesRef.current = updated;
        } catch {
          toast.error(`Failed to upload ${selected[i].name}`);
          const filtered = imagesRef.current.filter(
            (img) => img.id !== placeholders[i].id
          );
          onChange(filtered);
          imagesRef.current = filtered;
        }
      }
    },
    [images, onChange]
  );

  const handleRemove = (id: string) => {
    onChange(images.filter((img) => img.id !== id));
  };

  const handleDragStart = (idx: number) => setDragIdx(idx);
  const handleDragOver = (e: React.DragEvent, idx: number) => {
    e.preventDefault();
    if (dragIdx === null || dragIdx === idx) return;
    const reordered = [...images];
    const [moved] = reordered.splice(dragIdx, 1);
    reordered.splice(idx, 0, moved);
    onChange(reordered);
    setDragIdx(idx);
  };

  return (
    <div className="space-y-2">
      <div className="grid grid-cols-4 gap-3 sm:grid-cols-4">
        {images.map((img, idx) => (
          <div
            key={img.id}
            draggable
            onDragStart={() => handleDragStart(idx)}
            onDragOver={(e) => handleDragOver(e, idx)}
            onDragEnd={() => setDragIdx(null)}
            className="group relative aspect-square overflow-hidden rounded-lg border bg-muted"
          >
            <Image
              src={img.preview || img.thumbnail_url || img.image_url}
              alt={`Image ${idx + 1}`}
              fill
              className="object-cover"
              sizes="150px"
            />
            {img.isUploading && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
              </div>
            )}
            {idx === 0 && (
              <span className="absolute left-1 top-1 rounded bg-primary px-1.5 py-0.5 text-[10px] font-medium text-primary-foreground">
                Cover
              </span>
            )}
            <div className="absolute right-1 top-1 flex gap-1 opacity-0 transition-opacity group-hover:opacity-100">
              <button
                type="button"
                onClick={() => handleRemove(img.id)}
                className="rounded-full bg-black/60 p-1 text-white hover:bg-black/80"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
            <div className="absolute bottom-1 left-1 opacity-0 transition-opacity group-hover:opacity-100">
              <GripVertical className="h-4 w-4 text-white drop-shadow" />
            </div>
          </div>
        ))}

        {images.length < MAX_IMAGES && (
          <label className="flex aspect-square cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/25 bg-muted/50 transition-colors hover:border-primary/50 hover:bg-muted">
            <ImagePlus className="mb-1 h-6 w-6 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">Add Photo</span>
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp,image/heic"
              multiple
              className="hidden"
              onChange={(e) => e.target.files && handleFiles(e.target.files)}
            />
          </label>
        )}
      </div>
      <p className="text-xs text-muted-foreground">
        {images.length}/{MAX_IMAGES} photos. Drag to reorder. First image is the cover.
      </p>
    </div>
  );
}
