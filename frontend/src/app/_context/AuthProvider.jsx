"use client";

import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [authenticated, setAuthenticated] = useState(false);
  const [authloading, setAuthloading] = useState(true);

  // Check login state on mount
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await fetch(`http://localhost:8080/auth/me`, {
          credentials: "include", // send cookie automatically
        });

        setAuthenticated(res.ok); // true if cookie valid
      } catch {
        setAuthenticated(false);
      } finally {
        setAuthloading(false);
      }
    };

    checkAuth();
  }, []);

  return (
    <AuthContext.Provider value={{ authenticated, authloading, setAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
