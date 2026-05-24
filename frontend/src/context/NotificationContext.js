import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useAuth } from './AuthContext';
import { getSocket } from '../services/socket';
import { userAPI } from '../services/api';

const NotificationContext = createContext(null);

const mapNotification = (n) => ({
  id: n._id || n.id,
  title: n.title || 'Notification',
  message: n.message || '',
  type: n.type || 'info',
  createdAt: n.createdAt || new Date().toISOString(),
  read: Boolean(n.read),
  artworkId: n.artworkId?._id || n.artworkId || null
});

export function NotificationProvider({ children }) {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [toasts, setToasts] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);

  const refreshNotifications = useCallback(async () => {
    if (!user?.id) return;
    try {
      const res = await userAPI.getNotifications(50);
      const mapped = (res.data.data || []).map(mapNotification);
      setNotifications(mapped);
      setUnreadCount(res.data.unreadCount ?? mapped.filter((n) => !n.read).length);
    } catch {
      /* keep existing list on transient errors */
    }
  }, [user?.id]);

  const pushToast = useCallback((notification) => {
    const toast = {
      id: `toast-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      title: notification.title || 'Notification',
      message: notification.message || '',
      type: notification.type || 'info'
    };
    setToasts((prev) => [toast, ...prev].slice(0, 5));
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  useEffect(() => {
    if (!user?.id) {
      setNotifications([]);
      setToasts([]);
      setUnreadCount(0);
      return undefined;
    }

    const socket = getSocket();
    socket.emit('join-user', user.id);
    refreshNotifications();

    const onNotification = (payload) => {
      pushToast(payload);
      refreshNotifications();
    };
    socket.on('notification:new', onNotification);

    return () => {
      socket.off('notification:new', onNotification);
    };
  }, [user?.id, refreshNotifications, pushToast]);

  const value = useMemo(() => ({
    notifications,
    toasts,
    unreadCount,
    pushToast,
    dismissToast,
    refreshNotifications,
    markRead: async (ids = []) => {
      if (!ids.length) return;
      const unreadInSelection = notifications.filter((n) => ids.includes(n.id) && !n.read).length;
      await userAPI.markNotificationsRead(ids);
      setNotifications((prev) => prev.map((n) => (ids.includes(n.id) ? { ...n, read: true } : n)));
      setUnreadCount((prev) => Math.max(0, prev - unreadInSelection));
    },
    markAllRead: async () => {
      await userAPI.markNotificationsRead([]);
      setUnreadCount(0);
      setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    }
  }), [notifications, toasts, unreadCount, pushToast, dismissToast, refreshNotifications]);

  return <NotificationContext.Provider value={value}>{children}</NotificationContext.Provider>;
}

export function useNotifications() {
  return useContext(NotificationContext);
}
