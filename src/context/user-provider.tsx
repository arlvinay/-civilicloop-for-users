'use client';

import { createContext, useContext, useState, useMemo, ReactNode } from 'react';
import type { UserRole, UserProfile } from '@/lib/types';
import { mockUser } from '@/lib/mock-data';

type UserContextType = {
  user: UserProfile | null;
  role: UserRole;
  isLoading: boolean;
};

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(mockUser);
  const [isLoading, setIsLoading] = useState(false);
  const role = user?.role || 'generator';

  const value = useMemo(() => ({
    user,
    role,
    isLoading
  }), [user, role, isLoading]);

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}
