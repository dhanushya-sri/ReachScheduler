'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Icons } from '@/components/icons';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function LoginPage() {
  const { user, signIn, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (user) {
      router.push('/dashboard');
    }
  }, [user, router]);

  if (isLoading || user) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-16 w-16 animate-spin" />
      </div>
    );
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4">
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
          <div className="flex justify-center items-center gap-2 mb-2">
            <Icons.logo className="h-8 w-8 text-primary" />
            <CardTitle className="text-2xl font-headline">ReachScheduler</CardTitle>
          </div>
          <CardDescription>Sign in to manage your email campaigns</CardDescription>
        </CardHeader>
        <CardContent>
          <Button
            className="w-full"
            onClick={() => signIn()}
            disabled={isLoading}
          >
            <Icons.google className={cn('mr-2 h-4 w-4', isLoading && 'hidden')} />
            <Loader2 className={cn('mr-2 h-4 w-4 animate-spin', !isLoading && 'hidden')} />
            Sign in with Google
          </Button>
        </CardContent>
      </Card>
    </main>
  );
}
