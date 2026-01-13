import { create } from "zustand";
import type { AuthUser } from "../type/user";

interface AuthState {
  token: string | null;
  refreshToken: string | null;
  user: AuthUser | null;

  setToken: (token: string) => void;
  setRefreshToken: (token: string) => void;
  setUser: (user: AuthUser) => void;
  clearAuth: () => void;
}

const TOKEN_KEY = "__AUTH_TOKEN__";
const REFRESH_TOKEN_KEY = "__REFRESH_TOKEN__";
const USER_KEY = "mtf_user";

export const useAuthStore = create<AuthState>((set) => ({
  token: localStorage.getItem(TOKEN_KEY),
  refreshToken: localStorage.getItem(REFRESH_TOKEN_KEY),
  user: (() => {
    const u = localStorage.getItem(USER_KEY);
    return u ? JSON.parse(u) : null;
  })(),

  setToken: (token) => {
    localStorage.setItem(TOKEN_KEY, token);
    set({ token });
  },

  setRefreshToken: (token) => {
    localStorage.setItem(REFRESH_TOKEN_KEY, token);
    set({ refreshToken: token });
  },

  setUser: (user) => {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
    set({ user });
  },

  clearAuth: () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(REFRESH_TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    set({ token: null,refreshToken: null, user: null });
  },
}));
