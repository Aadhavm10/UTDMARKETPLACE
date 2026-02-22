"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { useEffect, useRef } from "react";
import { MessageBubble } from "@/components/MessageBubble";
import { MessageInput } from "@/components/MessageInput";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { formatPrice } from "@backend/utils";
import { createClient } from "@backend/supabase/client";
import type { Message } from "@backend/types";

interface ConversationData {
  conversation: {
    id: string;
    listing: {
      id: string;
      title: string;
      status: string;
      price: number;
      thumbnail: string | null;
    };
    other_user: {
      id: string;
      display_name: string;
      avatar_url: string | null;
    };
  };
  messages: Message[];
}

export default function ConversationPage() {
  const { conversationId } = useParams<{ conversationId: string }>();
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const { data, isLoading } = useQuery<ConversationData>({
    queryKey: ["conversation", conversationId],
    queryFn: () =>
      fetch(`/api/conversations/${conversationId}`).then((r) => r.json()),
  });

  const sendMutation = useMutation({
    mutationFn: async (body: string) => {
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ conversation_id: conversationId, body }),
      });
      if (!res.ok) throw new Error();
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["conversation", conversationId] });
      queryClient.invalidateQueries({ queryKey: ["conversations"] });
    },
  });

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [data?.messages]);

  useEffect(() => {
    const supabase = createClient();
    const channel = supabase
      .channel(`messages:${conversationId}`)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "messages",
          filter: `conversation_id=eq.${conversationId}`,
        },
        () => {
          queryClient.invalidateQueries({ queryKey: ["conversation", conversationId] });
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [conversationId, queryClient]);

  if (isLoading) return <LoadingSpinner className="min-h-screen" />;
  if (!data) return null;

  const { conversation, messages } = data;

  return (
    <div className="flex h-[calc(100vh-4rem)] flex-col">
      <div className="flex items-center gap-3 border-b p-3">
        <Button asChild variant="ghost" size="icon" className="shrink-0 lg:hidden">
          <Link href="/messages">
            <ArrowLeft className="h-5 w-5" />
          </Link>
        </Button>

        <Link
          href={`/listings/${conversation.listing.id}`}
          className="flex min-w-0 items-center gap-3"
        >
          {conversation.listing.thumbnail && (
            <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-md">
              <Image
                src={conversation.listing.thumbnail}
                alt=""
                fill
                className="object-cover"
                sizes="40px"
              />
            </div>
          )}
          <div className="min-w-0">
            <p className="truncate text-sm font-medium">
              {conversation.listing.title}
            </p>
            <p className="text-xs text-muted-foreground">
              {formatPrice(conversation.listing.price)} &middot;{" "}
              {conversation.other_user.display_name}
            </p>
          </div>
        </Link>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto p-4">
        {messages.map((msg) => (
          <MessageBubble
            key={msg.id}
            body={msg.body}
            createdAt={msg.created_at}
            isMine={msg.sender_id === user?.id}
          />
        ))}
        <div ref={messagesEndRef} />
      </div>

      <MessageInput
        onSend={(body) => sendMutation.mutate(body)}
        disabled={sendMutation.isPending}
      />
    </div>
  );
}
