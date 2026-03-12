import { createContext } from "react";
import type { AuthUser } from "../type";

export type AuthContextValue = {
  user: AuthUser | null;
  accessToken: string | null;
  login: (accessToken: string) => Promise<void>;
  logout: () => void;
};

// Chỉ context, không component
export const AuthContext = createContext<AuthContextValue | undefined>(
  undefined
);