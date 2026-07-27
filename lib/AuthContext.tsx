"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { saveTokens, getRefreshToken, clearTokens } from "./tokenStorage";
import { getProfile } from "./authService";
import { setOnAuthFailure } from "./apiClient";
import type { Profile } from "./types";

interface AuthContextValue {
  profile: Profile | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (accessToken: string, refreshToken: string) => Promise<void>;
  logout: () => void;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  const logout = useCallback(() => {
    clearTokens();
    setProfile(null);
    router.replace("/login");
  }, [router]);

  const refreshProfile = useCallback(async () => {
    try {
      const data = await getProfile();
      setProfile(data);
    } catch {
      setProfile(null);
    }
  }, []);

  const login = useCallback(async (accessToken: string, refreshToken: string) => {
    saveTokens(accessToken, refreshToken);
    await refreshProfile();
  }, [refreshProfile]);

  useEffect(() => {
    setOnAuthFailure(() => logout());
    return () => setOnAuthFailure(null);
  }, [logout]);

  useEffect(() => {
    (async () => {
      if (getRefreshToken()) {
        await refreshProfile();
      }
      setIsLoading(false);
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AuthContext.Provider
      value={{ profile, isLoading, isAuthenticated: Boolean(profile), login, logout, refreshProfile }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
};
