
import styled from "styled-components";

export const PageContainer = styled.div`
  display: flex;
  min-height: 100vh;
  background: #EEEEEE;
  color: #243746;
  font-family: "Inter", "Segoe UI", sans-serif;
`;

export const Sidebar = styled.aside`
  width: 270px;
  min-width: 270px;
  background: #071B2B;
  color: white;
  display: flex;
  flex-direction: column;
  padding: 24px 15px 18px;
  position: fixed;
  inset: 0 auto 0 0;
  z-index: 1000;
  overflow-y: auto;
  transition: transform 0.3s ease;

  @media (max-width: 1050px) {
    transform: translateX(${({ $open }) => ($open ? "0" : "-100%")});
  }
`;

export const Brand = styled.div`
  display: flex;
  align-items: center;
  gap: 11px;
  padding: 2px 9px 29px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.13);
`;

export const BrandIcon = styled.div`
  width: 43px;
  height: 43px;
  min-width: 43px;
  border-radius: 12px;
  background: #167D8D;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #FFFFFF;
`;

export const BrandText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const BrandName = styled.span`
  color: #FFFFFF;
  font-size: 19px;
  font-weight: 750;
`;

export const BrandSubtitle = styled.span`
  color: #B9E4E8;
  font-size: 9px;
  font-weight: 600;
  letter-spacing: 1.7px;
`;

export const SidebarCloseButton = styled.button`
  display: none;
  margin-left: auto;
  background: transparent;
  border: none;
  color: #FFFFFF;
  cursor: pointer;

  @media (max-width: 1050px) {
    display: flex;
  }
`;

export const MenuLabel = styled.p`
  margin: 27px 10px 13px;
  color: #8FA5B4;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 1.5px;
`;

export const MenuItem = styled.button`
  width: 100%;
  min-height: 43px;
  display: flex;
  align-items: center;
  gap: 12px;
  position: relative;
  padding: 10px 11px;
  margin-bottom: 5px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  text-align: left;
  font-family: inherit;
  font-size: 12px;
  font-weight: ${({ $active }) => ($active ? "650" : "500")};
  color: ${({ $active }) => ($active ? "#FFFFFF" : "#B8C7D0")};
  background: ${({ $active }) =>
    $active ? "rgba(22,125,141,0.25)" : "transparent"};
  transition: 0.2s ease;

  &:hover {
    background: rgba(22, 125, 141, 0.2);
    color: #FFFFFF;
  }

  svg {
    flex-shrink: 0;
    color: ${({ $active }) => ($active ? "#B9E4E8" : "#91A6B4")};
  }
`;

export const ActiveIndicator = styled.span`
  position: absolute;
  right: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 3px;
  height: 23px;
  border-radius: 4px;
  background: #B9E4E8;
`;

export const SidebarBottom = styled.div`
  margin-top: auto;
  padding-top: 28px;
`;

export const HelpCard = styled.div`
  padding: 15px;
  margin-bottom: 15px;
  border: 1px solid rgba(185, 228, 232, 0.2);
  border-radius: 11px;
  background: rgba(185, 228, 232, 0.07);
`;

export const HelpIcon = styled.div`
  color: #B9E4E8;
  margin-bottom: 9px;
`;

export const HelpTitle = styled.h4`
  color: #FFFFFF;
  font-size: 13px;
  margin: 0 0 6px;
`;

export const HelpText = styled.p`
  color: #A9BBC5;
  font-size: 10px;
  line-height: 1.6;
  margin: 0;
`;

export const LogoutButton = styled.button`
  width: 100%;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  border: none;
  border-top: 1px solid rgba(255, 255, 255, 0.13);
  background: transparent;
  color: #D7E2E8;
  font-family: inherit;
  font-size: 12px;
  cursor: pointer;

  &:hover {
    color: #B9E4E8;
  }
`;

export const MainContent = styled.main`
  flex: 1;
  min-width: 0;
  width: calc(100% - 270px);
  margin-left: 270px;
  padding: 28px 35px;

  @media (max-width: 1050px) {
    width: 100%;
    margin-left: 0;
  }

  @media (max-width: 768px) {
    padding: 20px 15px;
  }
`;

export const Header = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
  margin-bottom: 30px;
  flex-wrap: wrap;
`;

export const HeaderLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
`;

export const MenuButton = styled.button`
  border: none;
  background: #FFFFFF;
  color: #071B2B;
  padding: 9px;
  border-radius: 8px;
  cursor: pointer;

  @media (min-width: 1051px) {
    display: none;
  }
`;

export const Breadcrumb = styled.div`
  color: #77858E;
  font-size: 13px;
  margin-bottom: 6px;
`;

export const HeaderTitle = styled.h1`
  color: #071B2B;
  font-size: 25px;
  margin: 0;
  font-weight: 700;

  @media (max-width: 600px) {
    font-size: 21px;
  }
`;

export const HeaderRight = styled.div`
  display: flex;
  align-items: center;
  gap: 18px;
`;

export const HeaderDate = styled.span`
  display: flex;
  align-items: center;
  gap: 6px;
  color: #77858E;
  font-size: 13px;

  @media (max-width: 600px) {
    display: none;
  }
`;

export const NotificationButton = styled.button`
  width: 40px;
  height: 40px;
  border: 1px solid #E2E8EA;
  border-radius: 10px;
  background: #FFFFFF;
  color: #243746;
  cursor: pointer;
`;

export const UserAvatar = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #167D8D;
  color: #FFFFFF;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
`;

export const PageHeading = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 15px;
  margin-bottom: 25px;
`;

export const PageTitle = styled.h2`
  color: #071B2B;
  font-size: 23px;
  margin: 0 0 7px;
`;

export const PageDescription = styled.p`
  color: #77858E;
  font-size: 14px;
  margin: 0;
`;

export const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
  margin-bottom: 25px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

export const StatCard = styled.div`
  background: #FFFFFF;
  padding: 20px;
  border-radius: 12px;
  border: 1px solid #E2E8EA;
`;

export const StatLabel = styled.p`
  color: #77858E;
  font-size: 13px;
  margin: 0 0 10px;
`;

export const StatValue = styled.h3`
  color: #071B2B;
  font-size: 27px;
  margin: 0;
`;

export const ContentCard = styled.div`
  background: #FFFFFF;
  border: 1px solid #E2E8EA;
  border-radius: 12px;
  padding: 24px;
  margin-bottom: 24px;

  @media (max-width: 600px) {
    padding: 16px;
  }
`;

export const SectionTitle = styled.h3`
  color: #071B2B;
  font-size: 17px;
  margin: 0;
`;

export const Toolbar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 14px;
  margin-bottom: 20px;
`;

export const FilterSelect = styled.select`
  padding: 11px 14px;
  border: 1px solid #E2E8EA;
  border-radius: 8px;
  background: #FFFFFF;
  color: #243746;
  outline: none;
  cursor: pointer;
`;

export const PrimaryButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 11px 16px;
  background: #167D8D;
  color: #FFFFFF;
  border: none;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.2s;

  &:hover {
    background: #116674;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

export const SecondaryButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  padding: 9px 12px;
  background: #FFFFFF;
  color: #167D8D;
  border: 1px solid #D7E5E7;
  border-radius: 7px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;

  &:hover {
    background: #EAF5F6;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

export const NotificationActions = styled.div`
  display: flex;
  align-items: center;
  gap: 9px;
  flex-wrap: wrap;
`;

export const NotificationList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const NotificationCard = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 15px;
  padding: 18px;
  border: 1px solid #E2E8EA;
  border-radius: 10px;
  background: ${({ $read }) => ($read ? "#FFFFFF" : "#F0F8F9")};

  @media (max-width: 600px) {
    flex-wrap: wrap;
  }
`;

export const NotificationIcon = styled.div`
  width: 44px;
  height: 44px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 11px;
  background: ${({ $color }) => `${$color}18`};
  color: ${({ $color }) => $color};
`;

export const NotificationContent = styled.div`
  flex: 1;
  min-width: 150px;
`;

export const NotificationTitle = styled.h4`
  display: flex;
  align-items: center;
  gap: 9px;
  flex-wrap: wrap;
  color: #071B2B;
  font-size: 14px;
  margin: 0 0 7px;
`;

export const NotificationMessage = styled.p`
  color: #647681;
  font-size: 13px;
  line-height: 1.6;
  margin: 0 0 9px;
`;

export const NotificationDate = styled.span`
  display: block;
  color: #89969D;
  font-size: 11px;
`;

export const ReadBadge = styled.span`
  padding: 4px 8px;
  border-radius: 20px;
  background: #DDF1F2;
  color: #167D8D;
  font-size: 10px;
  font-weight: 700;
`;

export const EmptyState = styled.div`
  text-align: center;
  padding: 45px 15px;
  color: #77858E;

  svg {
    color: #AAB8BE;
    margin-bottom: 12px;
  }

  h3 {
    color: #243746;
    margin: 0 0 8px;
    font-size: 16px;
  }

  p {
    margin: 0;
    font-size: 13px;
  }
`;

export const MobileOverlay = styled.div`
  display: ${({ $open }) => ($open ? "block" : "none")};
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.45);
  z-index: 999;

  @media (min-width: 1051px) {
    display: none;
  }
`;
