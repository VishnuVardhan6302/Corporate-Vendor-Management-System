import React from "react";
import { FileClock, Building2, Upload, Star, Info } from "lucide-react";

// Shared notification data used by the Notifications page and the
// header notification panel, so both always show the same list.

const STORAGE_KEY = "notifications";
export const NOTIFICATIONS_EVENT = "notifications-updated";

const MAX_NOTIFICATIONS = 50;

// Which Admin Settings switch controls each notification type.
const PREFERENCE_FOR_TYPE = {
  contract: "contractAlerts",
  vendor: "vendorUpdates",
  document: "documentAlerts",
  performance: "performanceAlerts",
};

// Earlier versions stored four placeholder notifications with ids 1-4.
const isPlaceholder = (item) => typeof item?.id === "number" && item.id <= 4;

export const loadNotifications = () => {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (!Array.isArray(parsed)) return [];

    if (parsed.some(isPlaceholder)) {
      const cleaned = parsed.filter((item) => !isPlaceholder(item));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cleaned));
      return cleaned;
    }

    return parsed;
  } catch {
    return [];
  }
};

export const saveNotifications = (notifications) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notifications));
  window.dispatchEvent(new Event(NOTIFICATIONS_EVENT));
};

const isTypeEnabled = (type) => {
  try {
    const preferences = JSON.parse(
      localStorage.getItem("adminPreferences") || "{}"
    );
    const key = PREFERENCE_FOR_TYPE[type];
    return !key || preferences[key] !== false;
  } catch {
    return true;
  }
};

// Adds a notification for something that happened in the app.
// `key` stops the same event being announced twice.
export const addNotification = ({ type, title, message, key }) => {
  if (!isTypeEnabled(type)) return;

  const notifications = loadNotifications();
  if (key && notifications.some((item) => item.key === key)) return;

  const notification = {
    id: `NTF-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    key: key || null,
    type,
    title,
    message,
    date: new Date().toISOString(),
    read: false,
  };

  saveNotifications(
    [notification, ...notifications].slice(0, MAX_NOTIFICATIONS)
  );
};

// One reminder per contract that ends within the next 30 days.
export const notifyExpiringContracts = () => {
  let contracts;

  try {
    contracts = JSON.parse(localStorage.getItem("contracts") || "[]");
  } catch {
    return;
  }

  if (!Array.isArray(contracts)) return;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  contracts.forEach((contract) => {
    const endDate = new Date(contract.endDate);
    if (Number.isNaN(endDate.getTime())) return;

    const days = Math.round((endDate - today) / (1000 * 60 * 60 * 24));
    if (days < 0 || days > 30) return;

    addNotification({
      type: "contract",
      key: `contract-expiry-${contract.id}-${contract.endDate}`,
      title: "Contract Expiry Reminder",
      message: `${contract.contractId || "A contract"} with ${
        contract.vendorName || "a vendor"
      } ${days === 0 ? "expires today" : `expires in ${days} day${days === 1 ? "" : "s"}`}.`,
    });
  });
};

export const markNotificationRead = (notifications, id) =>
  notifications.map((item) =>
    item.id === id ? { ...item, read: true } : item
  );

export const markAllNotificationsRead = (notifications) =>
  notifications.map((item) => ({ ...item, read: true }));

export const removeNotification = (notifications, id) =>
  notifications.filter((item) => item.id !== id);

export const getNotificationIcon = (type, size = 20) => {
  switch (type) {
    case "contract":
      return <FileClock size={size} />;
    case "vendor":
      return <Building2 size={size} />;
    case "document":
      return <Upload size={size} />;
    case "performance":
      return <Star size={size} />;
    default:
      return <Info size={size} />;
  }
};

export const getNotificationColor = (type) => {
  switch (type) {
    case "contract":
      return "#E49B28";
    case "vendor":
      return "#167D8D";
    case "document":
      return "#4785C5";
    case "performance":
      return "#8B63BD";
    default:
      return "#77858E";
  }
};

// "Just now", "5 min ago", "3 hours ago", "2 days ago", then the date.
export const formatRelativeTime = (date) => {
  const time = new Date(date).getTime();
  if (Number.isNaN(time)) return "";

  const minutes = Math.floor((Date.now() - time) / 60000);

  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes} min ago`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hour${hours === 1 ? "" : "s"} ago`;

  const days = Math.floor(hours / 24);
  if (days < 7) return `${days} day${days === 1 ? "" : "s"} ago`;

  return new Date(time).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

export const formatNotificationDate = (date) => {
  const notificationDate = new Date(date);

  if (Number.isNaN(notificationDate.getTime())) {
    return "Date unavailable";
  }

  return notificationDate.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};
