
"use client";

import { useState } from "react";
import { Sparkles, Image as ImageIcon, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { aiCaptionAndHashtagSuggestions } from "@/ai/flows/ai-caption-and-hashtag-suggestions";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";

export function PostCreator({ onSuccess }: { onSuccess: () => void }) {
  const [description, setDescription] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [suggestions, setSuggestions] = useState<{ captions: string[], hashtags: string[] } | null>(null);

  const mockPhoto = PlaceHolderImages.find(img => img.id === 'post1')?.imageUrl;

  const handleGenerateAI = async () => {
    if (!mockPhoto) return;
    setIsGenerating(true);
    try {
      // Simulate providing data URI
      const response = await aiCaptionAndHashtagSuggestions({
        description: description || "A beautiful photo",
        photoDataUri: "data:image/jpeg;base64,mockdata" // simplified for demo
      });
      setSuggestions({
        captions: response.captionSuggestions,
        hashtags: response.hashtagSuggestions
      });
    } catch (error) {
      console.error("AI Generation failed", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const selectCaption = (cap: string) => {
    setDescription(cap);
    setSuggestions(null);
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-3">
        <div className="relative aspect-square w-20 overflow-hidden rounded-md bg-secondary">
          {mockPhoto && (
            <Image 
              src={mockPhoto} 
              alt="Preview" 
              fill 
              className="object-cover"
            />
          )}
        </div>
        <div className="flex-1">
          <Textarea 
            placeholder="Write a caption..." 
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="min-h-[80px] border-none p-0 focus-visible:ring-0 text-sm"
          />
        </div>
      </div>

      <div className="flex items-center justify-between border-y py-2">
        <button 
          onClick={handleGenerateAI}
          disabled={isGenerating}
          className="flex items-center gap-2 text-sm font-semibold text-primary"
        >
          {isGenerating ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Sparkles className="h-4 w-4" />
          )}
          AI Caption Suggestions
        </button>
      </div>

      {suggestions && (
        <div className="space-y-3 rounded-lg bg-secondary p-3">
          <h4 className="text-xs font-bold uppercase text-muted-foreground">Suggestions</h4>
          <div className="space-y-2">
            {suggestions.captions.map((cap, i) => (
              <button 
                key={i} 
                onClick={() => selectCaption(cap)}
                className="block w-full text-left text-sm hover:text-primary"
              >
                {cap}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-2 pt-2">
            {suggestions.hashtags.map((tag, i) => (
              <span key={i} className="text-xs text-primary">#{tag.replace('#', '')}</span>
            ))}
          </div>
        </div>
      )}

      <Button 
        onClick={onSuccess} 
        className="w-full bg-primary font-semibold text-white hover:bg-primary/90"
      >
        Share
      </Button>
    </div>
  );
}
