import React, { createContext, useEffect, useMemo, useState } from "react";

const AUTH_STORAGE_KEY = "oms.auth.user";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(AUTH_STORAGE_KEY);
      if (raw) setUser(JSON.parse(raw));
    } catch {
      localStorage.removeItem(AUTH_STORAGE_KEY);
    } finally {
      setIsCheckingAuth(false);
    }
  }, []);

  const login = async ({ email, password, remember }) => {
    await new Promise((r) => setTimeout(r, 500));
    const isValid = email === "admin@example.com" && password === "admin123";
    if (!isValid) {
      const err = new Error("Invalid email or password.");
      err.code = "INVALID_CREDENTIALS";
      throw err;
    }
    const nextUser = { name: "Admin", email };
    setUser(nextUser);
    if (remember) localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(nextUser));
    else localStorage.removeItem(AUTH_STORAGE_KEY);
    return nextUser;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(AUTH_STORAGE_KEY);
  };

  const value = useMemo(
    () => ({ user, isAuthenticated: Boolean(user), isCheckingAuth, login, logout }),
    [user, isCheckingAuth]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

