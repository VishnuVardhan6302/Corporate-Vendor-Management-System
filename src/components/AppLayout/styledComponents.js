import styled from "styled-components";

// Shared VendorSphere layout.
// These styles are taken from the Vendor Directory module so every
// module shares the same sidebar, header, page heading and stat cards.

// ---------------- PAGE SHELL ----------------

export const PageWrapper = styled.div`
  display: flex;
  min-height: 100vh;
  background: #EEEEEE;
  font-family: "Inter", "Segoe UI", sans-serif;
`;

export const MobileOverlay = styled.div`
  display: none;

  @media (max-width: 900px) {
    display: block;
    position: fixed;
    inset: 0;
    background: rgba(7, 27, 43, 0.65);
    z-index: 90;
  }
`;

// ---------------- SIDEBAR ----------------

export const Sidebar = styled.aside`
  width: 260px;
  min-width: 260px;
  height: 100vh;
  height: 100dvh;
  box-sizing: border-box;
  position: sticky;
  top: 0;
  overflow-y: auto;
  scrollbar-width: none;
  display: flex;
  flex-direction: column;
  padding: 24px 16px 18px;

  &::-webkit-scrollbar {
    display: none;
  }
  background: #071B2B;
  color: #EEEEEE;
  z-index: 100;
  transition: transform 0.3s ease;

  @media (max-width: 900px) {
    position: fixed;
    left: 0;
    top: 0;
    width: 275px;
    max-width: 85vw;
    transform: ${({ $open }) =>
      $open ? "translateX(0)" : "translateX(-100%)"};
  }
`;

export const Brand = styled.div`
  display: flex;
  align-items: center;
  gap: 11px;
  padding: 2px 12px 28px;
`;

export const BrandIcon = styled.div`
  width: 43px;
  height: 43px;
  border-radius: 12px;
  background: #167D8D;
  display: grid;
  place-items: center;
  color: white;
  flex-shrink: 0;
`;

export const BrandText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const BrandName = styled.h2`
  font-size: 19px;
  font-weight: 750;
  margin: 0;
  color: white;
`;

export const BrandSubtitle = styled.span`
  font-size: 8px;
  letter-spacing: 2px;
  color: #B9E4E8;
  font-weight: 700;
`;

export const MobileClose = styled.button`
  display: none;
  margin-left: auto;
  background: transparent;
  color: white;
  border: 0;
  cursor: pointer;

  @media (max-width: 900px) {
    display: block;
  }
`;

export const SidebarLabel = styled.div`
  font-size: 10px;
  letter-spacing: 1.6px;
  color: #8DA3B0;
  font-weight: 700;
  padding: 12px 12px;
`;

export const Navigation = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 7px;
`;

export const NavItem = styled.button`
  width: 100%;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 13px 12px;
  border: none;
  border-radius: 8px;
  background: ${({ $active }) => ($active ? "#167D8D" : "transparent")};
  color: ${({ $active }) => ($active ? "#FFFFFF" : "#C4D0D7")};
  font-family: inherit;
  font-size: 12px;
  font-weight: ${({ $active }) => ($active ? 700 : 500)};
  text-align: left;
  cursor: pointer;
  transition: 0.2s;

  &:hover {
    background: ${({ $active }) => ($active ? "#167D8D" : "#12364A")};
    color: white;
  }

  line-height: 1.35;

  svg {
    flex-shrink: 0;
  }

  span {
    flex: 1;
  }
`;

export const SidebarBottom = styled.div`
  margin-top: auto;
  padding-top: 25px;
`;

export const HelpCard = styled.div`
  background: #102D40;
  padding: 17px 12px;
  border-radius: 12px;
  margin-bottom: 18px;

  @media (max-height: 720px) {
    display: none;
  }
`;

export const HelpIcon = styled.div`
  color: #B9E4E8;
  margin-bottom: 10px;
`;

export const HelpTitle = styled.h4`
  margin: 0 0 7px;
  color: white;
  font-size: 13px;
`;

export const HelpText = styled.p`
  margin: 0;
  font-size: 11px;
  line-height: 1.6;
  color: #A9BBC5;
`;

export const LogoutButton = styled.button`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 13px 12px;
  width: 100%;
  border: none;
  background: transparent;
  color: #E6B6B6;
  cursor: pointer;
  font-family: inherit;
  font-size: 13px;
  border-radius: 8px;

  &:hover {
    background: #183448;
  }
`;

// ---------------- HEADER ----------------

export const MainContent = styled.main`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
`;

export const TopHeader = styled.header`
  min-height: 82px;
  box-sizing: border-box;
  padding: 15px 35px;
  background: white;
  border-bottom: 1px solid #E5EAED;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;

  @media (max-width: 600px) {
    padding: 15px;
  }
`;

export const HeaderLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 13px;
  min-width: 0;
`;

export const MobileMenu = styled.button`
  display: none;
  border: none;
  background: transparent;
  color: #071B2B;
  cursor: pointer;

  @media (max-width: 900px) {
    display: block;
  }
`;

export const HeaderHeading = styled.div`
  min-width: 0;
`;

export const PageTitle = styled.h2`
  font-size: 18px;
  color: #243746;
  margin: 0 0 6px;
  font-weight: 750;
`;

export const Breadcrumb = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  color: #88949B;
  font-size: 11px;
`;

export const HeaderRight = styled.div`
  display: flex;
  align-items: center;
  gap: 22px;

  @media (max-width: 500px) {
    gap: 12px;
  }
`;

export const NotificationButton = styled.button`
  position: relative;
  background: #F5F8F9;
  border: 1px solid #E7ECEF;
  border-radius: 10px;
  width: 39px;
  height: 39px;
  display: grid;
  place-items: center;
  color: #435762;
  cursor: pointer;
`;

export const NotificationDot = styled.span`
  position: absolute;
  top: 8px;
  right: 9px;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #E05252;
  border: 1.5px solid #F5F8F9;
`;

export const ProfileArea = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

export const Avatar = styled.div`
  width: 39px;
  height: 39px;
  border-radius: 50%;
  background: #167D8D;
  color: white;
  display: grid;
  place-items: center;
  font-size: 15px;
  font-weight: 700;
`;

export const ProfileDetails = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;

  @media (max-width: 500px) {
    display: none;
  }
`;

export const ProfileName = styled.strong`
  font-size: 12px;
  color: #243746;
`;

export const ProfileRole = styled.span`
  font-size: 10px;
  color: #82919A;
`;

// ---------------- PAGE CONTENT ----------------

export const Content = styled.div`
  flex: 1;
  width: 100%;
  box-sizing: border-box;
  padding: 30px 35px;
  max-width: 1700px;
  margin: 0 auto;

  @media (max-width: 700px) {
    padding: 20px 14px;
  }
`;

export const WelcomeSection = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 25px;

  @media (max-width: 850px) {
    align-items: flex-start;
    flex-direction: column;
  }
`;

export const WelcomeContent = styled.div``;

export const Eyebrow = styled.span`
  color: #167D8D;
  font-size: 10px;
  font-weight: 750;
  letter-spacing: 1.7px;
`;

export const WelcomeTitle = styled.h1`
  margin: 8px 0;
  font-size: clamp(23px, 3vw, 29px);
  color: #071B2B;
  font-weight: 750;
`;

export const WelcomeDescription = styled.p`
  margin: 0;
  color: #78868E;
  font-size: 13px;
  line-height: 1.6;
`;

export const WelcomeActions = styled.div`
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  flex-shrink: 0;

  /* Phones: buttons share the row equally and wrap when there's no room. */
  @media (max-width: 600px) {
    width: 100%;

    > button {
      flex: 1 1 150px;
    }
  }
`;

export const PrimaryButton = styled.button`
  border: none;
  background: #167D8D;
  color: white;
  padding: 12px 17px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-family: inherit;
  font-size: 12px;
  font-weight: 650;
  white-space: nowrap;
  cursor: pointer;
  transition: 0.2s;

  svg {
    flex-shrink: 0;
  }

  &:hover:not(:disabled) {
    background: #116574;
    transform: translateY(-2px);
  }

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }
`;

export const SecondaryButton = styled.button`
  border: 1px solid #DDE5E8;
  background: white;
  color: #344B59;
  padding: 11px 15px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-family: inherit;
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
  cursor: pointer;
  transition: 0.2s;

  svg {
    flex-shrink: 0;
  }

  &:hover:not(:disabled) {
    background: #F2F8F9;
    border-color: #167D8D;
  }

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }
`;

// ---------------- STATISTICS ----------------

export const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(${({ $columns }) => $columns || 4}, minmax(0, 1fr));
  gap: 17px;
  margin-bottom: 25px;

  @media (max-width: 1000px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 480px) {
    gap: 10px;
  }
`;

export const StatCard = styled.div`
  background: white;
  padding: 19px;
  border-radius: 12px;
  border: 1px solid #E7ECEF;
  transition: 0.2s;

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 22px rgba(7, 27, 43, 0.06);
  }

  @media (max-width: 480px) {
    padding: 13px;
  }
`;

export const StatTop = styled.div`
  display: flex;
  justify-content: space-between;
`;

export const StatIcon = styled.div`
  width: 42px;
  height: 42px;
  border-radius: 10px;
  display: grid;
  place-items: center;
  color: ${({ $color }) => $color};
  background: ${({ $background }) => $background};
`;

export const StatValue = styled.h2`
  margin: 15px 0 3px;
  font-size: 27px;
  color: #071B2B;
  font-weight: 750;
`;

export const StatTitle = styled.div`
  color: #344B59;
  font-size: 12px;
  font-weight: 700;
`;

export const StatDescription = styled.div`
  color: #91A0A8;
  font-size: 10px;
  margin-top: 6px;
`;

// ---------------- PANELS ----------------

export const Panel = styled.section`
  background: white;
  border: 1px solid #E5EAED;
  border-radius: 13px;
  padding: 23px;
  margin-bottom: 24px;

  @media (max-width: 600px) {
    padding: 15px 11px;
  }
`;

export const PanelHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
  margin-bottom: 22px;

  @media (max-width: 550px) {
    align-items: flex-start;
    flex-direction: column;
  }
`;

export const PanelTitle = styled.h3`
  margin: 0 0 7px;
  font-size: 16px;
  color: #243746;
`;

export const PanelSubtitle = styled.p`
  margin: 0;
  color: #84939B;
  font-size: 11px;
`;

export const TotalBadge = styled.span`
  background: #E3F3F4;
  color: #167D8D;
  padding: 8px 12px;
  border-radius: 7px;
  font-size: 11px;
  font-weight: 700;
`;

export const Footer = styled.footer`
  display: flex;
  justify-content: space-between;
  gap: 12px;
  color: #97A3A9;
  font-size: 10px;
  padding: 10px 2px 20px;

  @media (max-width: 500px) {
    flex-direction: column;
  }
`;

// ---------------- HEADER DROPDOWNS ----------------
// Shared frame for the notification panel and profile menu
// (same look as Panel: white, #E5EAED border, 13px radius).

export const DropdownWrapper = styled.div`
  position: relative;
`;

export const HeaderDropdown = styled.div`
  position: absolute;
  top: calc(100% + 12px);
  right: 0;
  z-index: 200;
  width: ${({ $width }) => $width || 410}px;
  display: flex;
  flex-direction: column;
  background: white;
  border: 1px solid #E5EAED;
  border-radius: 13px;
  box-shadow: 0 18px 40px rgba(7, 27, 43, 0.14);
  overflow: hidden;

  @media (max-width: 600px) {
    position: fixed;
    top: var(--panel-top, 76px);
    left: 12px;
    right: 12px;
    width: auto;
    max-height: calc(100vh - var(--panel-top, 76px) - 12px);
    max-height: calc(100dvh - var(--panel-top, 76px) - 12px);
  }
`;

export const DropdownHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
  padding: 18px 18px 12px;
`;

export const DropdownFooter = styled.div`
  display: flex;
  justify-content: center;
  padding: 12px 18px;
  border-top: 1px solid #E5EAED;
`;

export const FooterLink = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  border: 0;
  background: transparent;
  color: #167D8D;
  font-family: inherit;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
`;
