import { createContext, useContext, useEffect, useMemo, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem("techblog_token"));
  const [user, setUser] = useState(() => localStorage.getItem("techblog_user"));

  function login(password) {
    if (password !== "professor123") {
      return false;
    }

    localStorage.setItem("techblog_token", "professor123");
    localStorage.setItem("techblog_user", "Professor");
    setToken("professor123");
    setUser("Professor");
    return true;
  }

  function logout() {
    localStorage.removeItem("techblog_token");
    localStorage.removeItem("techblog_user");
    setToken(null);
    setUser(null);
  }

  const value = useMemo(
    () => ({
      token,
      user,
      isAuthenticated: token === "professor123",
      login,
      logout
    }),
    [token, user]
  );

  useEffect(() => {
    // Mantém a sessão após recarregar a página.
  }, []);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}