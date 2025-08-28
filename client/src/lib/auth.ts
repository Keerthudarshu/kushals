import { User } from "@shared/schema";

let currentUser: User | null = null;

export const getCurrentUser = (): User | null => {
  return currentUser;
};

export const setCurrentUser = (user: User | null): void => {
  currentUser = user;
};

export const isAuthenticated = (): boolean => {
  return currentUser !== null;
};

export const logout = (): void => {
  currentUser = null;
};
