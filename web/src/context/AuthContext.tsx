import createContextHook from "@nkzw/create-context-hook";
import { useState, useCallback } from "react";

interface AuthUser {
  name: string;
  email: string;
  role: "Admin" | "Employee";
  avatar: string;
}

interface AuthState {
  user: AuthUser | null;
  isAuthenticated: boolean;
  login: (email: string, _password: string) => void;
  signup: (name: string, email: string, _password: string) => void;
  logout: () => void;
}

export const [AuthProvider, useAuth] = createContextHook((): AuthState => {
  const [user, setUser] = useState<AuthUser | null>(null);

  const login = useCallback((email: string, _password: string) => {
    const name = email.includes("admin") ? "Arjun Mehta" : "Priya Shah";
    const role = email.includes("admin") ? "Admin" : "Employee";
    const avatar = name.split(" ").map((n) => n[0]).join("");
    setUser({ name, email, role, avatar });
  }, []);

  const signup = useCallback((name: string, email: string, _password: string) => {
    const avatar = name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);
    setUser({ name, email, role: "Employee", avatar });
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  return {
    user,
    isAuthenticated: user !== null,
    login,
    signup,
    logout,
  };
});
