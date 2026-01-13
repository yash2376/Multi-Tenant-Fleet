// import type { AuthUser } from "../type/user";

// const TOKEN_KEY = 'mtf_token';
// const USER_KEY = 'mtf_user';

// export const setToken = (token: string): void => {
//   localStorage.setItem(TOKEN_KEY, token);
// };

// export const getToken = (): string | null => {
//   return localStorage.getItem(TOKEN_KEY);
// };

// export const removeToken = (): void => {
//   localStorage.removeItem(TOKEN_KEY);
// };

// export const setUser = (user: AuthUser): void => {
//   localStorage.setItem(USER_KEY, JSON.stringify(user));
// };

// export const getUser = (): AuthUser | null => {
//   const user = localStorage.getItem(USER_KEY);
//   return user ? JSON.parse(user) : null;
// };

// export const clearAuth = (): void => {
//   removeToken();
//   localStorage.removeItem(USER_KEY);
// };

// export const isAuthenticated = (): boolean => {
//   return !!getToken();
// };

import type { AuthUser } from "../type/user";
import { useAuthStore } from "../store/authStore";

export const setToken = (token: string): void => {
  useAuthStore.getState().setToken(token);
};

export const getToken = (): string | null => {
  return useAuthStore.getState().token;
};

export const removeToken = (): void => {
  useAuthStore.getState().clearAuth();
};

export const setUser = (user: AuthUser): void => {
  useAuthStore.getState().setUser(user);
};

export const getUser = (): AuthUser | null => {
  return useAuthStore.getState().user;
};

export const clearAuth = (): void => {
  useAuthStore.getState().clearAuth();
};

export const isAuthenticated = (): boolean => {
  return !!useAuthStore.getState().token;
};

export const setRefreshToken = (token: string): void => {
  useAuthStore.getState().setRefreshToken(token);
};

export const getRefreshToken = (): string | null => {
  return useAuthStore.getState().refreshToken;
};