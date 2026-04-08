import { createContext, useContext, useState, useCallback, type ReactNode } from "react";

interface User {
  nome: string;
  email: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, senha: string) => boolean;
  register: (nome: string, email: string, senha: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

// Simple in-memory user store
const users = new Map<string, { nome: string; email: string; senha: string }>();

// Pre-seed an admin user
users.set("admin@email.com", { nome: "Admin", email: "admin@email.com", senha: "123456" });

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = useCallback((email: string, senha: string) => {
    const found = users.get(email);
    if (found && found.senha === senha) {
      setUser({ nome: found.nome, email: found.email });
      return true;
    }
    return false;
  }, []);

  const register = useCallback((nome: string, email: string, senha: string) => {
    if (users.has(email)) return false;
    users.set(email, { nome, email, senha });
    setUser({ nome, email });
    return true;
  }, []);

  const logout = useCallback(() => setUser(null), []);

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be inside AuthProvider");
  return ctx;
}
