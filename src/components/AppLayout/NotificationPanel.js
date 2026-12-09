import React, { useCallback, useEffect, useState } from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import { Bell, X, ChevronRight } from "lucide-react";

import {
  NotificationIcon,
  NotificationTitle,
  NotificationMessage,
  NotificationDate,
  EmptyState,
} from "../Notifications/styleComponents";

import {
  NOTIFICATIONS_EVENT,
  loadNotifications,
  saveNotifications,
  markNotificationRead,
  markAllNotificationsRead,
  removeNotification,
  notifyExpiringContracts,
  getNotificationIcon,
  getNotificationColor,
  formatRelativeTime,
} from "../Notifications/notificationStore";

import {
  NotificationButton,
  NotificationDot,
  PanelTitle,
  TotalBadge,
  DropdownWrapper,
  HeaderDropdown,
  DropdownHeader,
  DropdownFooter,
  FooterLink,
} from "./styledComponents";
import useHeaderDropdown from "./useHeaderDropdown";

// Bell button + dropdown notification panel shown in the top header.
const NotificationPanel = () => {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState(loadNotifications);

  const { open, toggle, wrapperRef, triggerRef, panelTop } = useHeaderDropdown({
    onOpen: () => setNotifications(loadNotifications()),
  });

  const unreadCount = notifications.filter((item) => !item.read).length;

  // Stay in sync with the Notifications page and other tabs,
  // and remind about contracts that are about to expire.
  useEffect(() => {
    const refresh = () => setNotifications(loadNotifications());

    notifyExpiringContracts();
    refresh();

    window.addEventListener(NOTIFICATIONS_EVENT, refresh);
    window.addEventListener("storage", refresh);
    window.addEventListener("focus", refresh);

    return () => {
      window.removeEventListener(NOTIFICATIONS_EVENT, refresh);
      window.removeEventListener("storage", refresh);
      window.removeEventListener("focus", refresh);
    };
  }, []);

  const update = useCallback((updated) => {
    setNotifications(updated);
    saveNotifications(updated);
  }, []);

  return (
    <DropdownWrapper ref={wrapperRef}>
      <NotificationButton
        ref={triggerRef}
        type="button"
        aria-label={
          unreadCount
            ? `Notifications, ${unreadCount} unread`
            : "Notifications"
        }
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={toggle}
      >
        <Bell size={19} />
        {unreadCount > 0 && <NotificationDot />}
      </NotificationButton>

      {open && (
        <HeaderDropdown
          $width={380}
          role="dialog"
          aria-label="Notifications"
          style={{ "--panel-top": `${panelTop}px` }}
        >
          <PanelHeader>
            <HeaderTitle>
              <PanelTitle>Notifications</PanelTitle>
              {unreadCount > 0 && <NewBadge>{unreadCount} New</NewBadge>}
            </HeaderTitle>

            {unreadCount > 0 && (
              <FooterLink
                type="button"
                onClick={() => update(markAllNotificationsRead(notifications))}
              >
                Mark all as read
              </FooterLink>
            )}
          </PanelHeader>

          <ScrollArea>
            {notifications.length === 0 ? (
              <EmptyState>
                <Bell size={32} />
                <h3>No notifications</h3>
                <p>You're all caught up.</p>
              </EmptyState>
            ) : (
              notifications.map((item) => (
                <Row
                  key={item.id}
                  $read={item.read}
                  role="button"
                  tabIndex={0}
                  onClick={() =>
                    !item.read &&
                    update(markNotificationRead(notifications, item.id))
                  }
                  onKeyDown={(event) => {
                    if ((event.key === "Enter" || event.key === " ") && !item.read) {
                      event.preventDefault();
                      update(markNotificationRead(notifications, item.id));
                    }
                  }}
                >
                  <RowIcon $color={getNotificationColor(item.type)}>
                    {getNotificationIcon(item.type, 16)}
                  </RowIcon>

                  <RowBody>
                    <RowTitle>{item.title}</RowTitle>
                    <RowMessage>{item.message}</RowMessage>
                    <NotificationDate>{formatRelativeTime(item.date)}</NotificationDate>
                  </RowBody>

                  <RowSide>
                    {!item.read && <UnreadDot aria-label="Unread" />}

                    <RemoveButton
                      type="button"
                      title="Remove"
                      aria-label={`Remove "${item.title}"`}
                      onClick={(event) => {
                        event.stopPropagation();
                        update(removeNotification(notifications, item.id));
                      }}
                    >
                      <X size={14} />
                    </RemoveButton>
                  </RowSide>
                </Row>
              ))
            )}
          </ScrollArea>

          <DropdownFooter>
            <FooterLink type="button" onClick={() => navigate("/notifications")}>
              View all notifications <ChevronRight size={15} />
            </FooterLink>
          </DropdownFooter>
        </HeaderDropdown>
      )}
    </DropdownWrapper>
  );
};

export default NotificationPanel;

// ---------------- PANEL LAYOUT ----------------
// Built from the shared panel, notification and sidebar-menu styles.

const PanelHeader = styled(DropdownHeader)`
  align-items: center;
  padding: 16px 18px;
  border-bottom: 1px solid #E5EAED;

  ${PanelTitle} {
    margin: 0;
  }
`;

const HeaderTitle = styled.div`
  display: flex;
  align-items: center;
  gap: 9px;
`;

const NewBadge = styled(TotalBadge)`
  padding: 4px 8px;
  font-size: 10px;
  white-space: nowrap;
`;

const ScrollArea = styled.div`
  max-height: min(400px, calc(100vh - 200px));
  overflow-y: auto;
  overscroll-behavior: contain;

  @media (max-width: 600px) {
    flex: 1;
    min-height: 0;
    max-height: none;
  }
`;

const RemoveButton = styled.button`
  width: 24px;
  height: 24px;
  display: grid;
  place-items: center;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: #82919A;
  cursor: pointer;
  opacity: 0;
  transition: 0.2s;

  &:hover {
    background: #E3F3F4;
    color: #167D8D;
  }

  &:focus-visible {
    opacity: 1;
  }

  @media (hover: none) {
    opacity: 1;
  }
`;

const Row = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 14px 18px;
  border-bottom: 1px solid #EDF1F2;
  background: ${({ $read }) => ($read ? "white" : "#F7FBFB")};
  cursor: ${({ $read }) => ($read ? "default" : "pointer")};
  transition: background 0.2s;

  &:last-child {
    border-bottom: 0;
  }

  &:hover {
    background: #F2F8F9;
  }

  &:hover ${RemoveButton} {
    opacity: 1;
  }

  &:focus-visible {
    outline: 2px solid #167D8D;
    outline-offset: -2px;
  }
`;

const RowIcon = styled(NotificationIcon)`
  width: 34px;
  height: 34px;
  border-radius: 9px;
`;

const RowBody = styled.div`
  flex: 1;
  min-width: 0;
`;

const RowTitle = styled(NotificationTitle)`
  font-size: 13px;
  margin: 0 0 3px;
`;

const RowMessage = styled(NotificationMessage)`
  font-size: 12px;
  line-height: 1.5;
  margin: 0 0 5px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const RowSide = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  min-width: 24px;
`;

const UnreadDot = styled.span`
  width: 8px;
  height: 8px;
  margin-top: 4px;
  border-radius: 50%;
  background: #167D8D;
`;
