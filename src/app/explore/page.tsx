import Image from "next/image";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { allPosts } from "@/lib/data";

export default function ExplorePage() {
  return (
    <div className="container mx-auto py-8">
      <div className="relative mb-8">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input placeholder="Search by hashtag or location" className="pl-10 h-12 text-lg" />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-1 sm:gap-4">
        {allPosts.map((post) => (
          <Link href="#" key={post.id} className="group relative aspect-square">
            <Image
              src={post.imageUrl}
              alt={post.imageDescription}
              fill
              className="object-cover rounded-md transition-transform duration-300 group-hover:scale-105"
              data-ai-hint={post.imageHint}
            />
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-md"></div>
          </Link>
        ))}
      </div>
    </div>
  );
}
