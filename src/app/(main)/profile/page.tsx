
"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Grid, Bookmark, User as UserIcon, LogOut } from "lucide-react";
import Image from "next/image";
import { getAvatarUrl, getOptimizedImageUrl } from "@/lib/cloudflare-utils";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useUser, useAuth, useDoc } from "@/firebase";
import { doc } from "firebase/firestore";
import { signOut } from "firebase/auth";
import { useRouter } from "next/navigation";
import { useFirestore } from "@/firebase";
import { useMemoFirebase } from "@/firebase/use-memo-firebase";

const USER_POSTS = ["post1", "post2", "post3", "story1", "post1", "post2"];

export default function ProfilePage() {
  const { user } = useUser();
  const auth = useAuth();
  const db = useFirestore();
  const router = useRouter();

  const userProfileRef = useMemoFirebase(() => {
    if (!db || !user?.uid) return null;
    return doc(db, 'users', user.uid);
  }, [db, user?.uid]);

  const { data: profile, loading } = useDoc(userProfileRef);

  const handleLogout = async () => {
    await signOut(auth);
    router.push('/login');
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-background pt-4">
      {/* Profile Header */}
      <div className="flex flex-col gap-6 px-4">
        <div className="flex items-center gap-8">
          <Avatar className="h-20 w-20">
            <AvatarImage src={user.photoURL || getAvatarUrl("user1")} />
            <AvatarFallback>{user.displayName?.[0] || user.email?.[0] || 'U'}</AvatarFallback>
          </Avatar>
          
          <div className="flex flex-1 justify-around text-center">
            <div className="flex flex-col">
              <span className="text-sm font-bold">12</span>
              <span className="text-xs text-muted-foreground">Posts</span>
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-bold">1.2k</span>
              <span className="text-xs text-muted-foreground">Followers</span>
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-bold">450</span>
              <span className="text-xs text-muted-foreground">Following</span>
            </div>
          </div>
        </div>

        <div className="space-y-1">
          <h2 className="text-sm font-bold">{user.displayName || profile?.displayName || user.email?.split('@')[0]}</h2>
          <p className="text-sm text-foreground">
            {profile?.bio || 'Creative developer & photography enthusiast. 📸✨'}
          </p>
        </div>

        <div className="flex gap-2">
          <Button variant="secondary" className="h-8 flex-1 text-sm font-semibold rounded-lg bg-secondary">
            Edit Profile
          </Button>
          <Button 
            variant="destructive" 
            className="h-8 flex-1 text-sm font-semibold rounded-lg"
            onClick={handleLogout}
          >
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-8">
        <Tabs defaultValue="posts" className="w-full">
          <TabsList className="w-full bg-transparent border-t rounded-none h-12 p-0">
            <TabsTrigger 
              value="posts" 
              className="flex-1 data-[state=active]:bg-transparent data-[state=active]:border-t data-[state=active]:border-foreground rounded-none h-full"
            >
              <Grid className="h-5 w-5" />
            </TabsTrigger>
            <TabsTrigger 
              value="saved" 
              className="flex-1 data-[state=active]:bg-transparent data-[state=active]:border-t data-[state=active]:border-foreground rounded-none h-full"
            >
              <Bookmark className="h-5 w-5" />
            </TabsTrigger>
            <TabsTrigger 
              value="tagged" 
              className="flex-1 data-[state=active]:bg-transparent data-[state=active]:border-t data-[state=active]:border-foreground rounded-none h-full"
            >
              <UserIcon className="h-5 w-5" />
            </TabsTrigger>
          </TabsList>

          <TabsContent value="posts" className="m-0">
            <div className="grid grid-cols-3 gap-[2px]">
              {USER_POSTS.map((post, i) => (
                <div key={i} className="relative aspect-square bg-secondary">
                  <Image 
                    src={getOptimizedImageUrl(post, { width: 400, height: 400 })}
                    alt="Post"
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </TabsContent>
          <TabsContent value="saved" className="flex items-center justify-center p-20 text-muted-foreground text-sm">
            No saved posts yet.
          </TabsContent>
          <TabsContent value="tagged" className="flex items-center justify-center p-20 text-muted-foreground text-sm">
            No tagged photos.
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
