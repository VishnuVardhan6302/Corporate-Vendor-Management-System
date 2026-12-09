
import React, {
  useEffect,
  useState
} from "react";

import {
  Bell,
  CheckCheck,
  Trash2,
  Check,
  BellDot
} from "lucide-react";

import {
  ContentCard,
  SectionTitle,
  Toolbar,
  FilterSelect,
  SecondaryButton,
  NotificationList,
  NotificationCard,
  NotificationIcon,
  NotificationContent,
  NotificationTitle,
  NotificationMessage,
  NotificationDate,
  NotificationActions,
  ReadBadge,
  EmptyState
} from "./styleComponents";

import {
  NOTIFICATIONS_EVENT,
  loadNotifications,
  saveNotifications,
  markNotificationRead,
  markAllNotificationsRead,
  removeNotification,
  getNotificationIcon,
  getNotificationColor,
  formatNotificationDate
} from "./notificationStore";

import AppLayout, {
  PageHeading,
  StatsRow,
  PrimaryButton as LayoutPrimaryButton,
  SecondaryButton as LayoutSecondaryButton
} from "../AppLayout";

const Notifications = () => {

  const [filter, setFilter] = useState("All");
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const refresh = () => setNotifications(loadNotifications());

    refresh();
    window.addEventListener(NOTIFICATIONS_EVENT, refresh);
    window.addEventListener("storage", refresh);

    return () => {
      window.removeEventListener(NOTIFICATIONS_EVENT, refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);

  const updateNotifications = (updatedNotifications) => {
    setNotifications(updatedNotifications);
    saveNotifications(updatedNotifications);
  };

  const unreadCount = notifications.filter(
    (item) => !item.read
  ).length;

  const readCount = notifications.filter(
    (item) => item.read
  ).length;

  const markAsRead = (id) =>
    updateNotifications(markNotificationRead(notifications, id));

  const markAllAsRead = () =>
    updateNotifications(markAllNotificationsRead(notifications));

  const deleteNotification = (id) =>
    updateNotifications(removeNotification(notifications, id));

  const clearAll = () => {
    if (window.confirm("Are you sure you want to delete all notifications?")) {
      updateNotifications([]);
    }
  };

  const filteredNotifications = notifications.filter((item) => {
    if (filter === "Read") return item.read;
    if (filter === "Unread") return !item.read;
    return true;
  });







  return (
    <AppLayout
      title="Notifications"
      breadcrumbs={["Notifications"]}
    >
        <PageHeading
          eyebrow="ALERTS & UPDATES"
          title="Notifications"
          description="Stay updated with vendor activities and important alerts."
          actions={
            <>
              <LayoutSecondaryButton
                type="button"
                onClick={markAllAsRead}
                disabled={unreadCount === 0}
              >
                <CheckCheck size={17} />
                Mark all as read
              </LayoutSecondaryButton>

              <LayoutPrimaryButton
                type="button"
                onClick={clearAll}
                disabled={notifications.length === 0}
              >
                <Trash2 size={17} />
                Clear all
              </LayoutPrimaryButton>
            </>
          }
        />

        <StatsRow
          stats={[
            {
              title: "Total Notifications",
              value: notifications.length,
              description: "All alerts received",
              icon: Bell,
              color: "#167D8D",
              background: "#E3F3F4",
            },
            {
              title: "Unread Notifications",
              value: unreadCount,
              description: "Waiting for your review",
              icon: BellDot,
              color: "#C28A32",
              background: "#FFF4DF",
            },
            {
              title: "Read Notifications",
              value: readCount,
              description: "Already reviewed",
              icon: CheckCheck,
              color: "#26845D",
              background: "#E5F4EC",
            },
          ]}
        />

        <ContentCard>
          <Toolbar>
            <SectionTitle>Recent Notifications</SectionTitle>

            <FilterSelect
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="All">All Notifications</option>
              <option value="Unread">Unread</option>
              <option value="Read">Read</option>
            </FilterSelect>
          </Toolbar>

          {filteredNotifications.length === 0 ? (
            <EmptyState>
              <Bell size={38} />
              <h3>No notifications found</h3>
              <p>There are no notifications in this category.</p>
            </EmptyState>
          ) : (
            <NotificationList>
              {filteredNotifications.map((item) => (
                <NotificationCard
                  key={item.id}
                  $read={item.read}
                >
                  <NotificationIcon
                    $color={getNotificationColor(item.type)}
                  >
                    {getNotificationIcon(item.type)}
                  </NotificationIcon>

                  <NotificationContent>
                    <NotificationTitle>
                      {item.title}
                      {!item.read && <ReadBadge>New</ReadBadge>}
                    </NotificationTitle>

                    <NotificationMessage>
                      {item.message}
                    </NotificationMessage>

                    <NotificationDate>
                      {formatNotificationDate(item.date)}
                    </NotificationDate>
                  </NotificationContent>

                  <NotificationActions>
                    {!item.read && (
                      <SecondaryButton
                        type="button"
                        onClick={() => markAsRead(item.id)}
                        title="Mark as read"
                      >
                        <Check size={15} />
                        Read
                      </SecondaryButton>
                    )}

                    <SecondaryButton
                      type="button"
                      onClick={() => deleteNotification(item.id)}
                      title="Delete notification"
                    >
                      <Trash2 size={15} />
                    </SecondaryButton>
                  </NotificationActions>
                </NotificationCard>
              ))}
            </NotificationList>
          )}
        </ContentCard>
    </AppLayout>
  );
};

export default Notifications;
