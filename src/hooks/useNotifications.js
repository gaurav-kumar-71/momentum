import { useEffect } from 'react';
import useStore from '../store/useStore';

export const useNotifications = () => {
  const { settings, updateSettings, addToast } = useStore();

  const requestPermission = async () => {
    if (!('Notification' in window)) {
      addToast({ type: 'error', message: 'Notifications not supported' });
      return false;
    }

    const permission = await Notification.requestPermission();
    if (permission === 'granted') {
      updateSettings({ notificationsEnabled: true });
      addToast({ type: 'success', message: 'Notifications enabled!' });
      return true;
    } else {
      updateSettings({ notificationsEnabled: false });
      return false;
    }
  };

  const scheduleReminder = (title, options) => {
    if (settings.notificationsEnabled && Notification.permission === 'granted') {
      // In a real PWA, this would go through the Service Worker via postMessage
      // For demo, we just show a local notification if foreground
      new Notification(title, {
        icon: '/icon-192.png',
        badge: '/icon-192.png',
        ...options
      });
    }
  };

  return { requestPermission, scheduleReminder, enabled: settings.notificationsEnabled };
};
