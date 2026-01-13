'use client';

import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { useRouter } from 'next/navigation';

interface AuthContextType {
  user: { email: string } | null;
  loading: boolean;
  login: (email: string) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<{ email: string } | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    try {
      const userEmail = localStorage.getItem('nexzen-user');
      if (userEmail) {
        setUser({ email: userEmail });
      }
    } catch (error) {
      console.error('Failed to access localStorage:', error);
    }
    setLoading(false);
  }, []);

  const login = (email: string) => {
    try {
      localStorage.setItem('nexzen-user', email);
      setUser({ email });
      router.push('/home');
    } catch (error) {
      console.error('Failed to access localStorage:', error);
    }
  };

  const logout = () => {
    try {
      localStorage.removeItem('nexzen-user');
      setUser(null);
      router.push('/login');
    } catch (error) {
      console.error('Failed to access localStorage:', error);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
