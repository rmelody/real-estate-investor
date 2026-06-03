"use client";

import { createContext, useContext, useState, ReactNode } from "react";

type User = { id: string; email: string; name: string } | null;

interface AuthContextValue {
  user: User;
  isLoaded: boolean;
  signOut: () => void;
}

const AuthContext = createContext<AuthContextValue>({
  user: { id: "demo", email: "investor@example.com", name: "Demo Investor" },
  isLoaded: true,
  signOut: () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user] = useState<User>({
    id: "demo",
    email: "investor@example.com",
    name: "Demo Investor",
  });

  const signOut = () => {
    // no-op in demo shell
  };

  return (
    <AuthContext.Provider value={{ user, isLoaded: true, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
