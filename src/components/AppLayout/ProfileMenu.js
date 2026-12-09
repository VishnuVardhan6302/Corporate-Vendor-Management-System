import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import {
  ChevronDown,
  Settings,
  Bell,
  LayoutDashboard,
  LogOut,
  Mail,
  BriefcaseBusiness,
} from "lucide-react";

import {
  ProfileArea,
  Avatar,
  ProfileDetails,
  ProfileName,
  ProfileRole,
  PanelSubtitle,
  DropdownWrapper,
  HeaderDropdown,
  DropdownHeader,
} from "./styledComponents";
import useHeaderDropdown from "./useHeaderDropdown";

// Fired by Admin Settings after the profile is saved.
export const PROFILE_EVENT = "profile-updated";

const readUser = () => {
  try {
    return JSON.parse(localStorage.getItem("loggedInUser") || "null");
  } catch {
    return null;
  }
};

const menuItems = [
  { label: "Business Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { label: "Notifications", path: "/notifications", icon: Bell },
  { label: "Admin Settings", path: "/settings", icon: Settings },
];

// Avatar, name and role in the top header; opens the profile menu.
const ProfileMenu = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(readUser);

  const { open, toggle, wrapperRef, triggerRef, panelTop } = useHeaderDropdown({
    // Pick up changes saved in Admin Settings.
    onOpen: () => setUser(readUser()),
  });

  // Show name changes from Admin Settings straight away.
  useEffect(() => {
    const refresh = () => setUser(readUser());

    window.addEventListener(PROFILE_EVENT, refresh);
    window.addEventListener("storage", refresh);

    return () => {
      window.removeEventListener(PROFILE_EVENT, refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);

  const userName = user?.fullName || user?.name || "Admin User";
  const userRole = user?.role || "Administrator";
  const initial = userName.charAt(0).toUpperCase();

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    navigate("/login");
  };

  return (
    <DropdownWrapper ref={wrapperRef}>
      <ProfileTrigger
        ref={triggerRef}
        type="button"
        aria-label={`Account menu for ${userName}`}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={toggle}
      >
        <Avatar>{initial}</Avatar>

        <ProfileDetails>
          <ProfileName>{userName}</ProfileName>
          <ProfileRole>{userRole}</ProfileRole>
        </ProfileDetails>

        <Chevron $open={open}>
          <ChevronDown size={16} />
        </Chevron>
      </ProfileTrigger>

      {open && (
        <HeaderDropdown
          $width={290}
          role="menu"
          aria-label="Account menu"
          style={{ "--panel-top": `${panelTop}px` }}
        >
          <DropdownHeader>
            <UserSummary>
              <LargeAvatar>{initial}</LargeAvatar>

              <ProfileDetails>
                <ProfileName>{userName}</ProfileName>
                <ProfileRole>{userRole}</ProfileRole>
              </ProfileDetails>
            </UserSummary>
          </DropdownHeader>

          {(user?.email || user?.company) && (
            <UserMeta>
              {user?.email && (
                <PanelSubtitle>
                  <Mail size={13} />
                  {user.email}
                </PanelSubtitle>
              )}

              {user?.company && (
                <PanelSubtitle>
                  <BriefcaseBusiness size={13} />
                  {user.company}
                </PanelSubtitle>
              )}
            </UserMeta>
          )}

          <MenuList>
            {menuItems.map((item) => {
              const Icon = item.icon;

              return (
                <MenuOption
                  key={item.path}
                  type="button"
                  role="menuitem"
                  onClick={() => navigate(item.path)}
                >
                  <Icon size={17} />
                  <span>{item.label}</span>
                </MenuOption>
              );
            })}
          </MenuList>

          <MenuFooter>
            <MenuOption
              type="button"
              role="menuitem"
              $danger
              onClick={handleLogout}
            >
              <LogOut size={17} />
              <span>Logout</span>
            </MenuOption>
          </MenuFooter>
        </HeaderDropdown>
      )}
    </DropdownWrapper>
  );
};

export default ProfileMenu;

// ---------------- STYLES ----------------
// Same colours, radius and spacing as the sidebar menu and header.

const ProfileTrigger = styled(ProfileArea).attrs({ as: "button" })`
  padding: 4px 6px 4px 4px;
  border: 1px solid transparent;
  border-radius: 12px;
  background: transparent;
  font-family: inherit;
  text-align: left;
  cursor: pointer;
  transition: 0.2s;

  &:hover,
  &[aria-expanded="true"] {
    background: #F5F8F9;
    border-color: #E7ECEF;
  }

  @media (max-width: 500px) {
    padding: 0;
    gap: 0;
    border: 0;

    &:hover,
    &[aria-expanded="true"] {
      background: transparent;
    }
  }
`;

const Chevron = styled.span`
  display: grid;
  place-items: center;
  color: #82919A;
  transition: transform 0.2s;
  transform: rotate(${({ $open }) => ($open ? "180deg" : "0deg")});

  @media (max-width: 500px) {
    display: none;
  }
`;

const UserSummary = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;

  ${ProfileDetails} {
    display: flex;
    min-width: 0;
  }

  ${ProfileName} {
    font-size: 14px;
  }

  ${ProfileRole} {
    font-size: 11px;
  }
`;

const LargeAvatar = styled(Avatar)`
  width: 46px;
  height: 46px;
  flex-shrink: 0;
  font-size: 18px;
`;

const UserMeta = styled.div`
  display: flex;
  flex-direction: column;
  gap: 7px;
  padding: 0 18px 14px;

  ${PanelSubtitle} {
    display: flex;
    align-items: center;
    gap: 7px;
    overflow-wrap: anywhere;
  }

  svg {
    flex-shrink: 0;
  }
`;

const MenuList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 10px;
  border-top: 1px solid #E5EAED;
  overflow-y: auto;
`;

const MenuFooter = styled.div`
  padding: 10px;
  border-top: 1px solid #E5EAED;
`;

const MenuOption = styled.button`
  width: 100%;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 11px 12px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: ${({ $danger }) => ($danger ? "#C2453D" : "#344B59")};
  font-family: inherit;
  font-size: 13px;
  font-weight: 600;
  text-align: left;
  cursor: pointer;
  transition: 0.2s;

  svg {
    flex-shrink: 0;
    color: ${({ $danger }) => ($danger ? "#C2453D" : "#167D8D")};
  }

  &:hover {
    background: ${({ $danger }) => ($danger ? "#FDECEA" : "#F2F8F9")};
  }
`;
