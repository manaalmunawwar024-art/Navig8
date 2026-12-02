import {
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { api, ApiError } from "../lib/api";
import { AuthContext } from "./auth.context";
import type { CurrentUser } from "./auth.types";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<CurrentUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null);

  async function refreshUser() {
    try {
      const payload = await api<{ user: CurrentUser }>("/api/v1/auth/me");
      setUser(payload.user);
      setAuthError(null);
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) {
        setUser(null);
        setAuthError(null);
      } else {
        setUser(null);
        setAuthError(error instanceof Error ? error.message : "Unable to connect to the authentication service.");
      }
    }
  }

  useEffect(() => {
    api<{ user: CurrentUser }>("/api/v1/auth/me")
      .then(({ user: currentUser }) => {
        setUser(currentUser);
        setAuthError(null);
      })
      .catch((error: unknown) => {
        setUser(null);
        if (error instanceof ApiError && error.status === 401) {
          setAuthError(null);
        } else {
          setAuthError(error instanceof Error ? error.message : "Unable to connect to the authentication service.");
        }
      })
      .finally(() => setLoading(false));
  }, []);

  async function login(email: string, password: string) {
    const payload = await api<{ user: CurrentUser }>("/api/v1/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
    setUser(payload.user);
    return payload.user;
  }

  async function logout() {
    await api<{ message: string }>("/api/v1/auth/logout", { method: "POST" });
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, authError, login, logout, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
}

