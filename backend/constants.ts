import type { ItemCondition, ListingCategory, ReportReason } from "./types";

export const CATEGORIES: { value: ListingCategory; label: string }[] = [
  { value: "textbooks", label: "Textbooks" },
  { value: "electronics", label: "Electronics" },
  { value: "furniture", label: "Furniture" },
  { value: "clothing", label: "Clothing" },
  { value: "tickets_events", label: "Tickets & Events" },
  { value: "housing_subletting", label: "Housing & Subletting" },
  { value: "services", label: "Services" },
  { value: "free_stuff", label: "Free Stuff" },
  { value: "other", label: "Other" },
];

export const CONDITIONS: { value: ItemCondition; label: string }[] = [
  { value: "new", label: "New" },
  { value: "like_new", label: "Like New" },
  { value: "good", label: "Good" },
  { value: "fair", label: "Fair" },
  { value: "poor", label: "Poor" },
];

export const REPORT_REASONS: { value: ReportReason; label: string }[] = [
  { value: "spam", label: "Spam" },
  { value: "prohibited_item", label: "Prohibited Item" },
  { value: "offensive", label: "Offensive Content" },
  { value: "scam", label: "Scam" },
  { value: "misrepresented", label: "Misrepresented" },
  { value: "other", label: "Other" },
];

export const MAX_IMAGES = 8;
export const MAX_IMAGE_SIZE_MB = 10;
export const MAX_IMAGE_SIZE_BYTES = MAX_IMAGE_SIZE_MB * 1024 * 1024;
export const THUMBNAIL_WIDTH = 400;
export const COMPRESSED_MAX_SIZE_MB = 1;
export const COMPRESSED_MAX_WIDTH = 1920;

export const LISTINGS_PER_PAGE = 20;
export const LISTING_EXPIRY_DAYS = 30;

export const CONDITION_COLORS: Record<ItemCondition, string> = {
  new: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
  like_new: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400",
  good: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
  fair: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",
  poor: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
};

export const PUBLIC_ROUTES = [
  "/",
  "/login",
  "/terms",
  "/privacy",
  "/api/auth",
];
