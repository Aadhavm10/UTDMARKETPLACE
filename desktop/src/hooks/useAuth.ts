"use client";

import { useSession } from "next-auth/react";
import type { SessionWithExtras } from "@/lib/auth";

export function useAuth() {
  const { data: session, status } = useSession();
  const typedSession = session as unknown as SessionWithExtras | null;

  return {
    user: typedSession?.user ?? null,
    isAdmin: typedSession?.isAdmin ?? false,
    isBanned: typedSession?.isBanned ?? false,
    isLoading: status === "loading",
    isAuthenticated: status === "authenticated",
  };
}
