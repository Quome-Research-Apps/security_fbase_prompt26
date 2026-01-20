import Image from "next/image";
import Link from "next/link";
import { notifications } from "@/lib/data";
import { UserAvatar } from "@/components/user-avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const NotificationText = ({ notification }: { notification: (typeof notifications)[0] }) => {
  const userLink = (
    <Link href={`/profile/${notification.fromUser.username}`} className="font-bold hover:underline">
      {notification.fromUser.username}
    </Link>
  );

  switch (notification.type) {
    case 'like':
      return <span>{userLink} liked your post.</span>;
    case 'comment':
      return <span>{userLink} commented on your post.</span>;
    case 'follow':
      return <span>{userLink} started following you.</span>;
    case 'mention':
      return <span>{userLink} mentioned you in a post.</span>;
    default:
      return null;
  }
};

export default function NotificationsPage() {
  return (
    <div className="container mx-auto max-w-2xl py-8">
      <Card>
        <CardHeader>
          <CardTitle>Notifications</CardTitle>
        </CardHeader>
        <CardContent className="divide-y">
          {notifications.map((notification) => (
            <div key={notification.id} className="flex items-center gap-4 p-4">
              <UserAvatar user={notification.fromUser} className="h-12 w-12" />
              <div className="flex-1 text-sm">
                <NotificationText notification={notification} />
                <p className="text-xs text-muted-foreground mt-1">{notification.timestamp}</p>
              </div>
              {notification.post ? (
                <Link href="#">
                  <div className="relative h-14 w-14">
                    <Image
                      src={notification.post.imageUrl!}
                      alt="Post image"
                      fill
                      className="rounded-md object-cover"
                    />
                  </div>
                </Link>
              ) : notification.type === 'follow' ? (
                 <Button size="sm" className="bg-primary hover:bg-primary/90">Follow Back</Button>
              ) : null}
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
