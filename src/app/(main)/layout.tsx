
'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useUser } from '@/firebase';
import { BottomTabNav } from "@/components/navigation/BottomTabNav";
import { Camera, Send, Loader2 } from "lucide-react";

export default function MainLayout({ children }: { children: React.ReactNode }) {
  const { user, loading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-background pb-14 md:pb-0 md:pl-0">
      <header className="sticky top-0 z-40 flex h-12 items-center justify-between border-b bg-background px-4 md:hidden">
        <Camera className="h-6 w-6 text-foreground" />
        <h1 className="text-xl font-bold tracking-tight">R2gram</h1>
        <Send className="h-6 w-6 text-foreground" />
      </header>

      <main className="mx-auto max-w-lg">
        {children}
      </main>

      <BottomTabNav />
    </div>
  );
}
