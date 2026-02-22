import { createServerClient } from "../supabase/server";
import type { User, PublicUser } from "../types";

export async function getUserById(id: string): Promise<User | null> {
  const supabase = createServerClient();
  const { data } = await supabase
    .from("users")
    .select("*")
    .eq("id", id)
    .single();
  return data as User | null;
}

export async function getPublicUser(id: string): Promise<PublicUser | null> {
  const supabase = createServerClient();
  const { data } = await supabase
    .from("users")
    .select(
      "id, display_name, avatar_url, bio, campus_area, avg_rating, review_count, listing_count, created_at"
    )
    .eq("id", id)
    .single();
  return data as PublicUser | null;
}

export async function updateUser(
  id: string,
  updates: Partial<Pick<User, "display_name" | "bio" | "campus_area" | "avatar_url">>
): Promise<User | null> {
  const supabase = createServerClient();
  const { data } = await supabase
    .from("users")
    .update(updates)
    .eq("id", id)
    .select("*")
    .single();
  return data as User | null;
}
