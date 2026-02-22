import { cn } from "@/lib/utils";
import { formatRelativeDate } from "@backend/utils";

interface MessageBubbleProps {
  body: string;
  createdAt: string;
  isMine: boolean;
}

export function MessageBubble({ body, createdAt, isMine }: MessageBubbleProps) {
  return (
    <div className={cn("flex", isMine ? "justify-end" : "justify-start")}>
      <div
        className={cn(
          "max-w-[75%] rounded-2xl px-4 py-2",
          isMine
            ? "rounded-br-sm bg-primary text-primary-foreground"
            : "rounded-bl-sm bg-muted"
        )}
      >
        <p className="text-sm whitespace-pre-wrap">{body}</p>
        <p
          className={cn(
            "mt-1 text-[10px]",
            isMine ? "text-primary-foreground/60" : "text-muted-foreground"
          )}
        >
          {formatRelativeDate(createdAt)}
        </p>
      </div>
    </div>
  );
}
