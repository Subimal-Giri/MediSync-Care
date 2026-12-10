import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Only the access token + user profile are persisted client-side. The
// refresh token itself lives in an httpOnly cookie set by the server and is
// never touched by JS, so it can't be read by an XSS payload.
export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      accessToken: null,
      isAuthenticated: false,

      setSession: ({ user, accessToken }) => set({ user, accessToken, isAuthenticated: true }),
      setAccessToken: (accessToken) => set({ accessToken }),
      setUser: (user) => set({ user }),
      logout: () => set({ user: null, accessToken: null, isAuthenticated: false }),
    }),
    { name: 'mediSync-auth', partialize: (state) => ({ user: state.user, accessToken: state.accessToken, isAuthenticated: state.isAuthenticated }) }
  )
);
