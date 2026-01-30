'use client';

import type { User } from '@/lib/types';
import { PlaceHolderImages } from './placeholder-images';

const MOCK_USER: User = {
  name: 'Alex Doe',
  email: 'alex.doe@example.com',
  avatar: PlaceHolderImages.find((img) => img.id === 'user-avatar')?.imageUrl || '',
};

const SESSION_KEY = 'reachscheduler.session';

export const signIn = async (): Promise<User | null> => {
  // In a real app, this would make an API call to Google,
  // get a token, and exchange it for a user session.
  return new Promise((resolve) => {
    setTimeout(() => {
      if (typeof window !== 'undefined') {
        localStorage.setItem(SESSION_KEY, JSON.stringify(MOCK_USER));
      }
      resolve(MOCK_USER);
    }, 500);
  });
};

export const signOut = async (): Promise<void> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      if (typeof window !== 'undefined') {
        localStorage.removeItem(SESSION_KEY);
      }
      resolve();
    }, 500);
  });
};

export const getSession = async (): Promise<User | null> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      if (typeof window === 'undefined') {
        resolve(null);
        return;
      }
      const sessionData = localStorage.getItem(SESSION_KEY);
      if (sessionData) {
        resolve(JSON.parse(sessionData));
      } else {
        resolve(null);
      }
    }, 200);
  });
};
