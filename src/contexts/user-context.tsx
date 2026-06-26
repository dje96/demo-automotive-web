'use client';

import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from 'react';

import { setUserForTracking, clearUserForTracking } from '@/lib/snowplow-config';

interface DemoUser {
  email: string;
  isLoggedIn: boolean;
}

interface UserContextValue {
  user: DemoUser | null;
  isLoading: boolean;
  login: (email: string) => void;
  logout: () => void;
}

const USER_KEY = 'demo-user';

const UserContext = createContext<UserContextValue | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<DemoUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Restore saved user on mount. requestAnimationFrame avoids hydration mismatch.
  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      try {
        const raw = window.localStorage.getItem(USER_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as DemoUser;
          if (parsed?.email) {
            setUser(parsed);
            setUserForTracking(parsed.email); // tracker has identity from the start
          }
        }
      } catch {
        /* ignore malformed state */
      }
      setIsLoading(false);
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  const login = useCallback((email: string) => {
    const next: DemoUser = { email, isLoggedIn: true };
    setUser(next);
    window.localStorage.setItem(USER_KEY, JSON.stringify(next));
    setUserForTracking(email);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    window.localStorage.removeItem(USER_KEY);
    clearUserForTracking();
  }, []);

  return (
    <UserContext.Provider value={{ user, isLoading, login, logout }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser(): UserContextValue {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error('useUser must be used within a UserProvider');
  return ctx;
}
