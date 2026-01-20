import type { User } from "@/lib/data";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

type UserAvatarProps = {
  user: Pick<User, "username" | "avatarUrl" | "fullName">;
  className?: string;
};

export function UserAvatar({ user, className }: UserAvatarProps) {
  const initials = user.fullName
    .split(" ")
    .map((n) => n[0])
    .join("");

  return (
    <Link href={`/profile/${user.username}`}>
      <Avatar className={cn(className)}>
        <AvatarImage src={user.avatarUrl} alt={user.fullName} />
        <AvatarFallback>{initials}</AvatarFallback>
      </Avatar>
    </Link>
  );
}
