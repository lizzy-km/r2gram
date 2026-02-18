
"use client";

import { useState } from "react";
import { PlusSquare, FileText, Film, Camera, X } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { PostCreator } from "./PostCreator";

export function CreateBottomSheet() {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<'selection' | 'post'>('selection');

  return (
    <Sheet open={isOpen} onOpenChange={(open) => {
      setIsOpen(open);
      if (!open) setMode('selection');
    }}>
      <SheetTrigger asChild>
        <button className="flex flex-col items-center">
          <PlusSquare className="h-6 w-6 text-foreground" />
        </button>
      </SheetTrigger>
      <SheetContent side="bottom" className="rounded-t-[20px] p-0 outline-none">
        <div className="mx-auto mt-2 h-1 w-10 rounded-full bg-muted" />
        <SheetHeader className="px-4 py-2">
          <SheetTitle className="text-center text-base font-semibold">
            {mode === 'selection' ? 'Create' : 'New Post'}
          </SheetTitle>
        </SheetHeader>
        
        <div className="p-4 pb-10">
          {mode === 'selection' ? (
            <div className="grid grid-cols-3 gap-4">
              <button 
                onClick={() => setMode('post')}
                className="flex flex-col items-center gap-2 rounded-lg p-4 hover:bg-accent"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary">
                  <FileText className="h-6 w-6" />
                </div>
                <span className="text-xs font-medium">Post</span>
              </button>
              <button className="flex flex-col items-center gap-2 rounded-lg p-4 hover:bg-accent">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary">
                  <Camera className="h-6 w-6" />
                </div>
                <span className="text-xs font-medium">Story</span>
              </button>
              <button className="flex flex-col items-center gap-2 rounded-lg p-4 hover:bg-accent">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary">
                  <Film className="h-6 w-6" />
                </div>
                <span className="text-xs font-medium">Reel</span>
              </button>
            </div>
          ) : (
            <PostCreator onSuccess={() => setIsOpen(false)} />
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
