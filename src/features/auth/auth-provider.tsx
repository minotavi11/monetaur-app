import { AuthContext, type AuthUser } from "@/shared/hooks/use-auth";
import { useEffect, useState, type ReactNode } from "react";
import * as authApi from "./api";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<"loading" | "signedIn" | "signedOut">(
    "loading",
  );
  const [user, setUser] = useState<AuthUser | null>(null);
  useEffect(() => {
    authApi.getSession().then((saved) => {
      setUser(saved);
      setStatus(saved ? "signedIn" : "signedOut");
    });
  }, []);
  async function signIn(email: string, password: string) {
    const u = await authApi.signIn(email, password);
    setUser(u);
    setStatus("signedIn");
    return u;
  }
  async function signUp(input: {
    username: string;
    email: string;
    password: string;
  }) {
    const u = await authApi.signUp(input);
    setUser(u);
    setStatus("signedIn");
    return u;
  }

  async function signOut() {
    await authApi.signOut();
    setUser(null);
    setStatus("signedOut");
  }

  return (
    <AuthContext value={{ status, user, signIn, signUp, signOut }}>
      {children}
    </AuthContext>
  );
}
