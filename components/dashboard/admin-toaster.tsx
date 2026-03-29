'use client';

import { useStore } from '@/lib/store/store';
import { Toaster } from 'sonner';
import { useEffect } from 'react';

export function AdminToaster() {
  const { notifications, markNotificationAsRead } = useStore();

  // Auto-mark notifications as read after displaying
  useEffect(() => {
    const unreadNotifications = notifications.filter((n) => !n.isRead);
    
    if (unreadNotifications.length > 0) {
      const timer = setTimeout(() => {
        unreadNotifications.forEach((notification) => {
          markNotificationAsRead(notification.id);
        });
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [notifications, markNotificationAsRead]);

  return (
    <Toaster
      position="top-right"
      toastOptions={{
        duration: 4000,
        style: {
          background: 'white',
          color: '#374151',
          border: '1px solid #E5E7EB',
          borderRadius: '12px',
          boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
        },
        classNames: {
          success: 'border-l-4 border-l-green-500',
          error: 'border-l-4 border-l-red-500',
          warning: 'border-l-4 border-l-amber-500',
          info: 'border-l-4 border-l-blue-500',
        },
      }}
      richColors
      closeButton
    />
  );
}
