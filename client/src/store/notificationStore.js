import { create } from 'zustand';

export const useNotificationStore = create((set, get) => ({
  items: [],
  unreadCount: 0,

  setInitial: (items, unreadCount) => set({ items, unreadCount }),
  addIncoming: (notification) =>
    set({ items: [notification, ...get().items], unreadCount: get().unreadCount + 1 }),
  markAllRead: () => set({ items: get().items.map((n) => ({ ...n, isRead: true })), unreadCount: 0 }),
  markOneRead: (id) =>
    set({
      items: get().items.map((n) => (n._id === id ? { ...n, isRead: true } : n)),
      unreadCount: Math.max(0, get().unreadCount - 1),
    }),
}));
