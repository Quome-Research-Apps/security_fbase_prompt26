"use client";

import type { Post } from "@/lib/data";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { UserAvatar } from "@/components/user-avatar";
import { Button } from "@/components/ui/button";
import { Heart, MessageCircle, Bookmark, MoreHorizontal, Send } from "lucide-react";
import { Input } from "./ui/input";
import { Separator } from "./ui/separator";

export function PostCard({ post }: { post: Post }) {
  const [isLiked, setIsLiked] = useState(false);
  const [likes, setLikes] = useState(post.likes);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikes(isLiked ? likes - 1 : likes + 1);
  };

  return (
    <Card className="w-full">
      <CardHeader className="flex flex-row items-center gap-3 space-y-0">
        <UserAvatar user={post.author} className="h-10 w-10" />
        <div className="flex flex-col">
          <Link
            href={`/profile/${post.author.username}`}
            className="font-bold hover:underline"
          >
            {post.author.username}
          </Link>
          <span className="text-sm text-muted-foreground">
            {post.location}
          </span>
        </div>
        <Button variant="ghost" size="icon" className="ml-auto">
          <MoreHorizontal />
        </Button>
      </CardHeader>
      <CardContent className="p-0">
        <div className="relative aspect-square w-full">
          <Image
            src={post.imageUrl}
            alt={post.imageDescription}
            fill
            className="object-cover"
            data-ai-hint={post.imageHint}
          />
        </div>
      </CardContent>
      <CardFooter className="flex flex-col items-start p-4">
        <div className="flex w-full items-center">
          <Button variant="ghost" size="icon" onClick={handleLike}>
            <Heart
              className={
                isLiked
                  ? "fill-red-500 text-red-500"
                  : ""
              }
            />
          </Button>
          <Button variant="ghost" size="icon">
            <MessageCircle />
          </Button>
          <Button variant="ghost" size="icon">
            <Send />
          </Button>
          <Button variant="ghost" size="icon" className="ml-auto">
            <Bookmark />
          </Button>
        </div>
        <div className="px-2 font-bold">{likes.toLocaleString()} likes</div>
        <div className="px-2 py-2 text-sm">
          <Link href={`/profile/${post.author.username}`} className="font-bold">
            {post.author.username}
          </Link>{" "}
          <span>{post.caption}</span>
          <div className="space-x-2">
            {post.hashtags.map((tag) => (
              <Link
                href={`/explore?tag=${tag.slice(1)}`}
                key={tag}
                className="text-primary hover:underline"
              >
                {tag}
              </Link>
            ))}
          </div>
        </div>
        {post.comments.length > 0 && (
          <div className="px-2 text-sm text-muted-foreground">
            View all {post.comments.length} comments
          </div>
        )}
        <div className="px-2 text-xs text-muted-foreground uppercase pt-2">
            {post.timestamp}
        </div>
        <Separator className="my-4" />
        <div className="flex w-full items-center gap-2">
            <Input placeholder="Add a comment..." className="bg-transparent border-0 focus-visible:ring-0 focus-visible:ring-offset-0 h-8" />
            <Button variant="ghost" size="sm">Post</Button>
        </div>
      </CardFooter>
    </Card>
  );
}
