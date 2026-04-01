import { createContext, useContext, useMemo, useState } from "react";

const AuthContext = createContext(null);

function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState({
    id: "u-1001",
    name: "Amara Perera",
    email: "amara@example.com",
    role: "customer",
    rewards: 1240,
    savedAddresses: 3
  });

  const isAuthenticated = Boolean(currentUser);
  const isAdmin = currentUser?.role === "admin";

  const login = ({ email, password }) => {
    if (!email || !password) return false;
    setCurrentUser((user) => user ?? {
      id: "u-1001",
      name: "Amara Perera",
      email,
      role: "customer",
      rewards: 1240,
      savedAddresses: 3
    });
    return true;
  };

  const register = ({ name, email }) => {
    if (!name || !email) return false;
    setCurrentUser({
      id: "u-1002",
      name,
      email,
      role: "customer",
      rewards: 320,
      savedAddresses: 1
    });
    return true;
  };

  const logout = () => setCurrentUser(null);
  const switchRole = () => {
    setCurrentUser((user) =>
      user ? { ...user, role: user.role === "admin" ? "customer" : "admin" } : user
    );
  };

  const value = useMemo(
    () => ({ currentUser, isAuthenticated, isAdmin, login, register, logout, switchRole }),
    [currentUser, isAuthenticated, isAdmin]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}

export { AuthProvider, useAuth };
