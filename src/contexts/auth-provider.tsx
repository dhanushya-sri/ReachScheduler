'use client';

import { getSession, signIn as signInAction, signOut as signOutAction } from '@/lib/auth';
import type { User } from '@/lib/types';
import { useRouter } from 'next/navigation';
import React, { createContext, useState, useEffect, useCallback } from 'react';

type AuthContextType = {
  user: User | null;
  isLoading: boolean;
  signIn: () => Promise<void>;
  signOut: () => Promise<void>;
};

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  const loadSession = useCallback(async () => {
    setIsLoading(true);
    const sessionUser = await getSession();
    setUser(sessionUser);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    loadSession();
  }, [loadSession]);
  
  const signIn = async () => {
    setIsLoading(true);
    const sessionUser = await signInAction();
    setUser(sessionUser);
    setIsLoading(false);
    router.push('/dashboard');
  };

  const signOut = async () => {
    setIsLoading(true);
    await signOutAction();
    setUser(null);
    setIsLoading(false);
    router.push('/login');
  };
  
  const value = { user, isLoading, signIn, signOut };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
