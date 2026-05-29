import { create } from "zustand";

export interface AuthUser {
  name: string;
  role: "CDTX" | "USER";
}

interface AuthState {
  user: AuthUser | null;
  setUser: (user: AuthUser | null) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  setUser: (user) => set({ user }),
}));
