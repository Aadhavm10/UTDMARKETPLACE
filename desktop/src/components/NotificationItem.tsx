"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { formatRelativeDate } from "@backend/utils";
import { MessageSquare, Star, ShoppingBag, Clock, AlertTriangle } from "lucide-react";
import type { Notification } from "@backend/types";

const iconMap: Record<string, React.ReactNode> = {
  new_message: <MessageSquare className="h-5 w-5 text-blue-500" />,
  review_received: <Star className="h-5 w-5 text-yellow-500" />,
  listing_sold: <ShoppingBag className="h-5 w-5 text-green-500" />,
  listing_expired: <Clock className="h-5 w-5 text-orange-500" />,
  price_drop: <AlertTriangle className="h-5 w-5 text-purple-500" />,
};

interface NotificationItemProps {
  notification: Notification;
  onRead: (id: string) => void;
}

export function NotificationItem({ notification, onRead }: NotificationItemProps) {
  const handleClick = () => {
    if (!notification.is_read) onRead(notification.id);
  };

  const content = (
    <div
      className={cn(
        "flex items-start gap-3 rounded-lg p-3 transition-colors hover:bg-accent",
        !notification.is_read && "bg-primary/5"
      )}
      onClick={handleClick}
    >
      <div className="mt-0.5 shrink-0">
        {iconMap[notification.type] ?? <MessageSquare className="h-5 w-5" />}
      </div>
      <div className="min-w-0 flex-1">
        <p className={cn("text-sm", !notification.is_read && "font-semibold")}>
          {notification.title}
        </p>
        <p className="mt-0.5 text-xs text-muted-foreground">{notification.body}</p>
        <p className="mt-1 text-xs text-muted-foreground">
          {formatRelativeDate(notification.created_at)}
        </p>
      </div>
      {!notification.is_read && (
        <div className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary" />
      )}
    </div>
  );

  if (notification.link) {
    return <Link href={notification.link}>{content}</Link>;
  }
  return content;
}
