"use client";

import { useQuery } from "@tanstack/react-query";
import { ConversationPreview } from "@/components/ConversationPreview";
import { EmptyState } from "@/components/EmptyState";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { MessageSquare } from "lucide-react";
import type { ConversationPreviewData } from "@backend/types";

export default function MessagesPage() {
  const { data: conversations, isLoading } = useQuery<ConversationPreviewData[]>({
    queryKey: ["conversations"],
    queryFn: () => fetch("/api/conversations").then((r) => r.json()),
  });

  if (isLoading) return <LoadingSpinner className="min-h-screen" />;

  return (
    <div className="mx-auto max-w-2xl px-4 py-6">
      <h1 className="mb-6 text-2xl font-bold">Messages</h1>
      {!conversations?.length ? (
        <EmptyState
          icon={<MessageSquare className="h-12 w-12" />}
          title="No messages yet"
          description="Browse listings and message a seller to get started!"
        />
      ) : (
        <div className="divide-y rounded-lg border">
          {conversations.map((conv) => (
            <ConversationPreview key={conv.id} conversation={conv} />
          ))}
        </div>
      )}
    </div>
  );
}
