import { useAuthStore } from '../store/authStore';

export function useAuth() {
  const { user, isAuthenticated, accessToken, setSession, logout } = useAuthStore();
  return { user, isAuthenticated, accessToken, setSession, logout };
}
