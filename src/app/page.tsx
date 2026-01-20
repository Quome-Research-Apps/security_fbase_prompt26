import { PostCard } from "@/components/post-card";
import { posts } from "@/lib/data";

export default function Home() {
  return (
    <div className="container mx-auto max-w-2xl py-8">
      <div className="space-y-8">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}
