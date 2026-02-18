
"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getAvatarUrl } from "@/lib/cloudflare-utils";

const MOCK_STORIES = [
  { id: 1, username: "your_story", profileKey: "user1", unseen: false },
  { id: 2, username: "travel_guru", profileKey: "user2", unseen: true },
  { id: 3, username: "foodie_vibes", profileKey: "post3", unseen: true },
  { id: 4, username: "arch_minimal", profileKey: "post2", unseen: true },
  { id: 5, username: "sky_high", profileKey: "story1", unseen: false },
];

export function StoriesBar() {
  return (
    <div className="flex gap-4 overflow-x-auto px-4 py-4 scrollbar-hide border-b bg-background">
      {MOCK_STORIES.map((story) => (
        <div key={story.id} className="flex flex-col items-center gap-1">
          <div className={cn(
            "flex h-16 w-16 items-center justify-center rounded-full p-[2px]",
            story.unseen ? "story-gradient" : "bg-muted"
          )}>
            <div className="flex h-full w-full items-center justify-center rounded-full bg-background p-[2px]">
              <Avatar className="h-full w-full border border-background">
                <AvatarImage src={getAvatarUrl(story.profileKey)} />
                <AvatarFallback>{story.username[0]}</AvatarFallback>
              </Avatar>
            </div>
          </div>
          <span className="max-w-[64px] truncate text-[10px] text-foreground">
            {story.username === 'your_story' ? 'Your Story' : story.username}
          </span>
        </div>
      ))}
    </div>
  );
}

import { cn } from "@/lib/utils";
