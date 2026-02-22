import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getInitials, formatRelativeDate, truncate } from "@backend/utils";
import { cn } from "@/lib/utils";
import type { ConversationPreviewData } from "@backend/types";

export function ConversationPreview({
  conversation,
  isActive,
}: {
  conversation: ConversationPreviewData;
  isActive?: boolean;
}) {
  const { other_user, last_message, unread_count, listing } = conversation;

  return (
    <Link
      href={`/messages/${conversation.id}`}
      className={cn(
        "flex items-start gap-3 rounded-lg p-3 transition-colors hover:bg-accent",
        isActive && "bg-accent"
      )}
    >
      <Avatar className="h-10 w-10 shrink-0">
        <AvatarImage src={other_user.avatar_url ?? undefined} />
        <AvatarFallback>{getInitials(other_user.display_name)}</AvatarFallback>
      </Avatar>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between">
          <span className="truncate font-medium">{other_user.display_name}</span>
          {last_message && (
            <span className="shrink-0 text-xs text-muted-foreground">
              {formatRelativeDate(last_message.created_at)}
            </span>
          )}
        </div>
        <p className="truncate text-xs text-muted-foreground">{listing.title}</p>
        {last_message && (
          <p className="mt-0.5 truncate text-sm text-muted-foreground">
            {truncate(last_message.body, 60)}
          </p>
        )}
      </div>
      {unread_count > 0 && (
        <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-[10px] font-bold text-primary-foreground">
          {unread_count}
        </span>
      )}
    </Link>
  );
}
