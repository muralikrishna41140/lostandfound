import { initialNotifications } from "@/data/workspace";
import type { AppNotification } from "@/types";

export const NOTIFICATIONS_STORAGE_KEY = "findit:notifications";

export function markNotificationRead(notifications: AppNotification[], id: string) {
  return notifications.map((notification) => notification.id === id ? { ...notification, read: true } : notification);
}

export function markAllNotificationsRead(notifications: AppNotification[]) {
  return notifications.map((notification) => ({ ...notification, read: true }));
}

export function getNotifications() {
  return initialNotifications;
}
