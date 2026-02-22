import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getInitials } from "@backend/utils";
import { Star } from "lucide-react";

interface UserCardProps {
  user: {
    id: string;
    display_name: string;
    avatar_url: string | null;
    avg_rating: number;
    review_count?: number;
    created_at?: string;
  };
  showLink?: boolean;
}

export function UserCard({ user, showLink = true }: UserCardProps) {
  const content = (
    <div className="flex items-center gap-3">
      <Avatar className="h-10 w-10">
        <AvatarImage src={user.avatar_url ?? undefined} alt={user.display_name} />
        <AvatarFallback>{getInitials(user.display_name)}</AvatarFallback>
      </Avatar>
      <div className="min-w-0">
        <p className="truncate font-medium">{user.display_name}</p>
        <div className="flex items-center gap-1 text-sm text-muted-foreground">
          <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
          <span>{user.avg_rating.toFixed(1)}</span>
          {user.review_count !== undefined && (
            <span>({user.review_count})</span>
          )}
        </div>
      </div>
    </div>
  );

  if (showLink) {
    return (
      <Link
        href={`/profile/${user.id}`}
        className="block rounded-lg p-2 transition-colors hover:bg-accent"
      >
        {content}
      </Link>
    );
  }

  return <div className="p-2">{content}</div>;
}
