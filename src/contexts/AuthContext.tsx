import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { MockUser, UserRole, mockUsers } from "@/lib/mock-data";

interface AuthContextType {
  user: MockUser | null;
  login: (role: UserRole) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  login: () => {},
  logout: () => {},
  isAuthenticated: false,
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<MockUser | null>(() => {
    const savedRole = sessionStorage.getItem("clinicflow_role");
    return savedRole ? mockUsers[savedRole as UserRole] ?? null : null;
  });

  const login = (role: UserRole) => {
    sessionStorage.setItem("clinicflow_role", role);
    setUser(mockUsers[role]);
  };
  const logout = () => {
    sessionStorage.removeItem("clinicflow_role");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
