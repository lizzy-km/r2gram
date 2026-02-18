
"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getAvatarUrl, getOptimizedImageUrl } from "@/lib/cloudflare-utils";

type PostProps = {
  user: {
    username: string;
    profileKey: string;
  };
  imageKey: string;
  caption: string;
  likes: number;
  timeAgo: string;
};

export function PostCard({ user, imageKey, caption, likes, timeAgo }: PostProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(likes);
  const [isPopping, setIsPopping] = useState(false);
  const lastTapRef = useRef<number>(0);

  const toggleLike = () => {
    setIsLiked(!isLiked);
    setLikeCount(prev => isLiked ? prev - 1 : prev + 1);
    if (!isLiked) {
      setIsPopping(true);
      setTimeout(() => setIsPopping(false), 300);
      
      // Haptic feedback simulation
      if (window.navigator.vibrate) {
        window.navigator.vibrate(10);
      }
    }
  };

  const handleDoubleTap = (e: React.MouseEvent) => {
    const now = Date.now();
    const DOUBLE_TAP_DELAY = 300;
    if (now - lastTapRef.current < DOUBLE_TAP_DELAY) {
      if (!isLiked) toggleLike();
    }
    lastTapRef.current = now;
  };

  return (
    <article className="mb-4 bg-background">
      {/* Header */}
      <div className="flex items-center justify-between p-3 px-3">
        <div className="flex items-center gap-2">
          <Avatar className="h-8 w-8">
            <AvatarImage src={getAvatarUrl(user.profileKey)} />
            <AvatarFallback>{user.username[0]}</AvatarFallback>
          </Avatar>
          <span className="text-sm font-semibold">{user.username}</span>
        </div>
        <button className="text-foreground">
          <MoreHorizontal className="h-5 w-5" />
        </button>
      </div>

      {/* Main Image */}
      <div 
        className="relative aspect-post w-full cursor-pointer bg-secondary"
        onClick={handleDoubleTap}
      >
        <Image
          src={getOptimizedImageUrl(imageKey)}
          alt={caption}
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
        {isPopping && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <Heart className="h-24 w-24 fill-white text-white opacity-80 pop-animation" />
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="px-3 py-3">
        <div className="flex items-center justify-between pb-2">
          <div className="flex items-center gap-4">
            <button onClick={toggleLike} className={cn("transition-transform", isPopping && "scale-125")}>
              <Heart className={cn("h-6 w-6", isLiked ? "fill-[#FF3040] text-[#FF3040]" : "text-foreground")} />
            </button>
            <button><MessageCircle className="h-6 w-6 text-foreground" /></button>
            <button><Send className="h-6 w-6 text-foreground" /></button>
          </div>
          <button><Bookmark className="h-6 w-6 text-foreground" /></button>
        </div>

        <div className="space-y-1">
          <p className="text-sm font-bold">{likeCount.toLocaleString()} likes</p>
          <p className="text-sm">
            <span className="font-bold mr-2">{user.username}</span>
            {caption}
          </p>
          <p className="text-[10px] uppercase text-muted-foreground">{timeAgo}</p>
        </div>
      </div>
    </article>
  );
}
