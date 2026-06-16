import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type User = { id: string; name: string; email: string; role: "user" | "admin"; avatar?: string };

type Ctx = {
  user: User | null;
  login: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  signup: (name: string, email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  logout: () => void;
};
const C = createContext<Ctx | null>(null);

const ADMIN = { email: "admin@shop.com", password: "admin123" };

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  useEffect(() => {
    if (typeof window === "undefined") return;
    try { const raw = localStorage.getItem("user"); if (raw) setUser(JSON.parse(raw)); } catch {}
  }, []);
  const persist = (u: User | null) => {
    setUser(u);
    if (typeof window !== "undefined") {
      if (u) localStorage.setItem("user", JSON.stringify(u));
      else localStorage.removeItem("user");
    }
  };
  return (
    <C.Provider value={{
      user,
      login: async (email, password) => {
        await new Promise((r) => setTimeout(r, 400));
        if (email === ADMIN.email && password === ADMIN.password) {
          persist({ id: "admin", name: "Admin", email, role: "admin" });
          return { ok: true };
        }
        if (email && password.length >= 4) {
          persist({ id: "u_" + email, name: email.split("@")[0], email, role: "user" });
          return { ok: true };
        }
        return { ok: false, error: "Invalid credentials" };
      },
      signup: async (name, email, password) => {
        await new Promise((r) => setTimeout(r, 400));
        if (!name || !email || password.length < 4) return { ok: false, error: "Please fill all fields (password 4+ chars)" };
        persist({ id: "u_" + email, name, email, role: "user" });
        return { ok: true };
      },
      logout: () => persist(null),
    }}>{children}</C.Provider>
  );
}
export const useAuth = () => { const c = useContext(C); if (!c) throw new Error("useAuth outside provider"); return c; };
