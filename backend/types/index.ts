export type ListingStatus = "active" | "sold" | "expired" | "removed";
export type ItemCondition = "new" | "like_new" | "good" | "fair" | "poor";
export type ListingCategory =
  | "textbooks"
  | "electronics"
  | "furniture"
  | "clothing"
  | "tickets_events"
  | "housing_subletting"
  | "services"
  | "free_stuff"
  | "other";
export type ReportReason =
  | "spam"
  | "prohibited_item"
  | "offensive"
  | "scam"
  | "misrepresented"
  | "other";
export type ReportStatus = "pending" | "reviewed" | "dismissed" | "action_taken";
export type ReportTargetType = "listing" | "user";
export type NotificationType =
  | "new_message"
  | "listing_sold"
  | "review_received"
  | "price_drop"
  | "listing_expired";

export interface User {
  id: string;
  email: string;
  display_name: string;
  avatar_url: string | null;
  bio: string;
  campus_area: string;
  is_admin: boolean;
  is_banned: boolean;
  listing_count: number;
  avg_rating: number;
  review_count: number;
  created_at: string;
  updated_at: string;
}

export interface PublicUser {
  id: string;
  display_name: string;
  avatar_url: string | null;
  bio: string;
  campus_area: string;
  avg_rating: number;
  review_count: number;
  listing_count: number;
  created_at: string;
}

export interface ListingImage {
  id: string;
  listing_id: string;
  image_url: string;
  thumbnail_url: string;
  display_order: number;
  created_at: string;
}

export interface Listing {
  id: string;
  seller_id: string;
  title: string;
  description: string;
  category: ListingCategory;
  price: number;
  is_negotiable: boolean;
  is_trade: boolean;
  condition: ItemCondition;
  status: ListingStatus;
  course_number: string | null;
  view_count: number;
  sold_to: string | null;
  sold_at: string | null;
  expires_at: string;
  created_at: string;
  updated_at: string;
}

export interface ListingWithSeller extends Listing {
  seller: PublicUser;
  images: ListingImage[];
  is_saved?: boolean;
}

export interface ListingCardData {
  id: string;
  title: string;
  price: number;
  is_negotiable: boolean;
  is_trade: boolean;
  condition: ItemCondition;
  category: ListingCategory;
  course_number: string | null;
  created_at: string;
  seller: {
    id: string;
    display_name: string;
    avatar_url: string | null;
    avg_rating: number;
  };
  thumbnail: string | null;
}

export interface Conversation {
  id: string;
  listing_id: string;
  buyer_id: string;
  seller_id: string;
  last_message_at: string;
  created_at: string;
}

export interface ConversationPreviewData {
  id: string;
  listing: {
    id: string;
    title: string;
    thumbnail: string | null;
    status: ListingStatus;
  };
  other_user: {
    id: string;
    display_name: string;
    avatar_url: string | null;
  };
  last_message: {
    body: string;
    created_at: string;
    sender_id: string;
  } | null;
  unread_count: number;
}

export interface Message {
  id: string;
  conversation_id: string;
  sender_id: string;
  body: string;
  is_read: boolean;
  created_at: string;
}

export interface Review {
  id: string;
  listing_id: string;
  reviewer_id: string;
  reviewee_id: string;
  rating: number;
  comment: string;
  created_at: string;
  reviewer?: PublicUser;
}

export interface SavedItem {
  id: string;
  user_id: string;
  listing_id: string;
  created_at: string;
}

export interface Report {
  id: string;
  reporter_id: string;
  target_type: ReportTargetType;
  target_id: string;
  reason: ReportReason;
  details: string;
  status: ReportStatus;
  resolved_by: string | null;
  resolved_at: string | null;
  created_at: string;
}

export interface Notification {
  id: string;
  user_id: string;
  type: NotificationType;
  title: string;
  body: string;
  link: string | null;
  is_read: boolean;
  created_at: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  nextCursor: string | null;
}

export interface AdminStats {
  total_users: number;
  active_listings: number;
  listings_today: number;
  listings_this_week: number;
  total_messages: number;
  pending_reports: number;
  total_sold: number;
}
