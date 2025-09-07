'use client';

import { Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/auth-context';
import { useEffect } from 'react';
import { LiveIndicator } from '@/components/live-indicator';

export default function LivePage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return (
      <div className="flex h-dvh w-full items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="text-center">
        <div className="flex justify-center mb-4">
            <LiveIndicator />
        </div>
        <h1 className="text-2xl font-bold">Live Streams</h1>
        <p className="text-muted-foreground">Live streams will appear here.</p>
      </div>
    </div>
  );
}
