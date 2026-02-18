
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Search, PlusSquare, Play, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { CreateBottomSheet } from "@/components/create/CreateBottomSheet";

export function BottomTabNav() {
  const pathname = usePathname();

  const navItems = [
    { href: "/", icon: Home, label: "Home" },
    { href: "/search", icon: Search, label: "Search" },
    { href: "/reels", icon: Play, label: "Reels" },
    { href: "/profile", icon: User, label: "Profile" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 flex h-14 items-center justify-around border-t bg-background px-4 md:hidden">
      <Link href="/" className="flex flex-col items-center">
        <Home 
          className={cn("h-6 w-6", pathname === "/" ? "fill-foreground" : "text-foreground")} 
        />
      </Link>
      
      <Link href="/search" className="flex flex-col items-center">
        <Search 
          className={cn("h-6 w-6", pathname === "/search" ? "stroke-[3px]" : "text-foreground")} 
        />
      </Link>

      <CreateBottomSheet />

      <Link href="/reels" className="flex flex-col items-center">
        <Play 
          className={cn("h-6 w-6", pathname === "/reels" ? "fill-foreground" : "text-foreground")} 
        />
      </Link>

      <Link href="/profile" className="flex flex-col items-center">
        <User 
          className={cn("h-6 w-6", pathname === "/profile" ? "fill-foreground" : "text-foreground")} 
        />
      </Link>
    </nav>
  );
}
