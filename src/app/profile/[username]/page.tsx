import Image from "next/image";
import Link from "next/link";
import { users, allPosts } from "@/lib/data";
import { UserAvatar } from "@/components/user-avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Lock, Grid3x3, Bookmark } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function ProfilePage({ params }: { params: { username: string } }) {
  const user = users.find((u) => u.username === params.username);
  const userPosts = allPosts.filter((p) => p.author.id === user?.id);

  if (!user) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold">User not found</h2>
        <p className="text-muted-foreground">
          The user @{params.username} does not exist.
        </p>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-5xl py-8">
      <header className="flex flex-col md:flex-row items-center gap-8 mb-12">
        <UserAvatar user={user} className="w-24 h-24 md:w-36 md:h-36 text-4xl" />
        <div className="flex-1 space-y-4">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-light">{user.username}</h1>
            <div className="flex gap-2">
                <Button size="sm" className="bg-secondary hover:bg-muted text-secondary-foreground">Follow</Button>
                <Button size="sm" variant="secondary">Message</Button>
            </div>
          </div>
          <div className="flex gap-8 text-sm">
            <span>
              <span className="font-bold">{userPosts.length}</span> posts
            </span>
            <span>
              <span className="font-bold">{user.followers.toLocaleString()}</span> followers
            </span>
            <span>
              <span className="font-bold">{user.following.toLocaleString()}</span> following
            </span>
          </div>
          <div>
            <p className="font-bold">{user.fullName}</p>
            <p className="text-muted-foreground">{user.bio}</p>
          </div>
        </div>
      </header>

      <Tabs defaultValue="posts" className="w-full">
        <TabsList className="border-t w-full justify-center bg-transparent p-0 rounded-none">
            <TabsTrigger value="posts" className="h-12 flex-1 rounded-none data-[state=active]:border-t-2 border-primary data-[state=active]:shadow-none -mt-px gap-2">
                <Grid3x3 className="h-4 w-4" /> POSTS
            </TabsTrigger>
            <TabsTrigger value="saved" className="h-12 flex-1 rounded-none data-[state=active]:border-t-2 border-primary data-[state=active]:shadow-none -mt-px gap-2">
                <Bookmark className="h-4 w-4" /> SAVED
            </TabsTrigger>
        </TabsList>
        <TabsContent value="posts">
             {user.isPrivate ? (
                <Card className="mt-8 flex flex-col items-center justify-center p-12 text-center">
                    <Lock className="h-16 w-16 text-muted-foreground mb-4" />
                    <h3 className="font-bold">This Account is Private</h3>
                    <p className="text-muted-foreground">Follow this account to see their photos and videos.</p>
                </Card>
            ) : (
                <div className="grid grid-cols-3 gap-1 sm:gap-4 mt-4">
                    {userPosts.map((post) => (
                    <Link href="#" key={post.id} className="group relative aspect-square">
                        <Image
                        src={post.imageUrl}
                        alt={post.imageDescription}
                        fill
                        className="object-cover rounded-md"
                        data-ai-hint={post.imageHint}
                        />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-md flex items-center justify-center text-white gap-4">
                            <span>❤️ {post.likes.toLocaleString()}</span>
                            <span>💬 {post.comments.length}</span>
                        </div>
                    </Link>
                    ))}
                </div>
            )}
        </TabsContent>
         <TabsContent value="saved">
             <div className="grid grid-cols-3 gap-1 sm:gap-4 mt-4">
                {/* Saved posts would go here */}
             </div>
             <div className="text-center text-muted-foreground mt-12">
                <p className="font-bold">No saved posts yet.</p>
                <p className="text-sm">Save photos and videos that you want to see again.</p>
             </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
