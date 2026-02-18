
"use client";

import { useEffect, useState } from "react";
import { StoriesBar } from "@/components/feed/StoriesBar";
import { PostCard } from "@/components/feed/PostCard";
import { Skeleton } from "@/components/ui/skeleton";

const MOCK_POSTS = [
  {
    id: 1,
    user: { username: "travel_guru", profileKey: "user2" },
    imageKey: "post1",
    caption: "The world is a book and those who do not travel read only one page. #travel #adventure",
    likes: 1245,
    timeAgo: "2 HOURS AGO"
  },
  {
    id: 2,
    user: { username: "arch_minimal", profileKey: "post2" },
    imageKey: "post2",
    caption: "Lines and shadows. #architecture #minimal",
    likes: 850,
    timeAgo: "5 HOURS AGO"
  },
  {
    id: 3,
    user: { username: "foodie_vibes", profileKey: "post3" },
    imageKey: "post3",
    caption: "Best lunch in the city! Highly recommend the pesto pasta. 🍝",
    likes: 2100,
    timeAgo: "1 DAY AGO"
  }
];

export default function HomeFeed() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="space-y-4">
        <StoriesBar />
        <div className="space-y-4">
          {[1, 2].map((i) => (
            <div key={i} className="space-y-3 px-3">
              <div className="flex items-center gap-2">
                <Skeleton className="h-8 w-8 rounded-full" />
                <Skeleton className="h-4 w-24" />
              </div>
              <Skeleton className="aspect-post w-full rounded-none" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col bg-background">
      <StoriesBar />
      <div className="flex flex-col divide-y-0">
        {MOCK_POSTS.map((post) => (
          <PostCard 
            key={post.id}
            user={post.user}
            imageKey={post.imageKey}
            caption={post.caption}
            likes={post.likes}
            timeAgo={post.timeAgo}
          />
        ))}
      </div>
    </div>
  );
}
