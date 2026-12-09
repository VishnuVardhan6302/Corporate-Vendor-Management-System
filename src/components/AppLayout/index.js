import React, {
  useState
} from "react";
import {
  useLocation,
  useNavigate
} from "react-router-dom";
import {
  LayoutDashboard,
  Building2,
  UserPlus,
  Users,
  FileText,
  BarChart3,
  FolderOpen,
  Bell,
  Settings,
  Menu,
  X,
  LogOut,
  BriefcaseBusiness,
  ChevronRight
} from "lucide-react";

import {
  PageWrapper,
  MobileOverlay,
  Sidebar,
  Brand,
  BrandIcon,
  BrandText,
  BrandName,
  BrandSubtitle,
  MobileClose,
  SidebarLabel,
  Navigation,
  NavItem,
  SidebarBottom,
  HelpCard,
  HelpIcon,
  HelpTitle,
  HelpText,
  LogoutButton,
  MainContent,
  TopHeader,
  HeaderLeft,
  MobileMenu,
  HeaderHeading,
  PageTitle,
  Breadcrumb,
  HeaderRight,
  Content,
  WelcomeSection,
  WelcomeContent,
  Eyebrow,
  WelcomeTitle,
  WelcomeDescription,
  WelcomeActions,
  StatsGrid,
  StatCard,
  StatTop,
  StatIcon,
  StatValue,
  StatTitle,
  StatDescription,
  Footer
} from "./styledComponents";
import NotificationPanel from "./NotificationPanel";
import ProfileMenu from "./ProfileMenu";

export { PROFILE_EVENT } from "./ProfileMenu";

export * from "./styledComponents";

export const navigation = [
  { title: "Business Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { title: "Vendor Registration", path: "/vendor-registration", icon: UserPlus },
  { title: "Vendor Directory", path: "/vendors", icon: Users },
  { title: "Vendor Profile", path: "/vendor-profile", icon: Building2 },
  { title: "Contract Management", path: "/contracts", icon: FileText },
  { title: "Vendor Performance Analytics", path: "/analytics", icon: BarChart3 },
  { title: "Document Management", path: "/documents", icon: FolderOpen },
  { title: "Notifications", path: "/notifications", icon: Bell },
  { title: "Admin Settings", path: "/settings", icon: Settings },
];



// Page heading used at the top of every module:
// eyebrow, title, description on the left and actions on the right.
export const PageHeading = ({ eyebrow, title, description, actions }) => (
  <WelcomeSection>
    <WelcomeContent>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <WelcomeTitle>{title}</WelcomeTitle>
      {description && <WelcomeDescription>{description}</WelcomeDescription>}
    </WelcomeContent>

    {actions && <WelcomeActions>{actions}</WelcomeActions>}
  </WelcomeSection>
);

// Statistic cards in the Vendor Directory style.
// stats: [{ title, value, description, icon, color, background }]
export const StatsRow = ({ stats }) => (
  <StatsGrid $columns={stats.length}>
    {stats.map((stat) => {
      const Icon = stat.icon;

      return (
        <StatCard key={stat.title}>
          <StatTop>
            <StatIcon
              $background={stat.background || "#E3F3F4"}
              $color={stat.color || "#167D8D"}
            >
              <Icon size={21} />
            </StatIcon>
          </StatTop>

          <StatValue>{stat.value}</StatValue>
          <StatTitle>{stat.title}</StatTitle>
          {stat.description && (
            <StatDescription>{stat.description}</StatDescription>
          )}
        </StatCard>
      );
    })}
  </StatsGrid>
);

// Sidebar + top header shared by every module.
// breadcrumbs: list of labels after "Home", e.g. ["Vendor Management", "Directory"]
const AppLayout = ({ title, breadcrumbs = [], children }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const [sidebarOpen, setSidebarOpen] = useState(false);



  const navigateTo = (path) => {
    navigate(path);
    setSidebarOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    navigate("/login");
  };

  const isActive = (path) =>
    location.pathname === path || location.pathname.startsWith(`${path}/`);

  return (
    <PageWrapper>
      {sidebarOpen && <MobileOverlay onClick={() => setSidebarOpen(false)} />}

      {/* SIDEBAR */}

      <Sidebar $open={sidebarOpen}>
        <Brand>
          <BrandIcon>
            <BriefcaseBusiness size={23} />
          </BrandIcon>

          <BrandText>
            <BrandName>VendorSphere</BrandName>
            <BrandSubtitle>MANAGEMENT SYSTEM</BrandSubtitle>
          </BrandText>

          <MobileClose
            type="button"
            aria-label="Close menu"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={21} />
          </MobileClose>
        </Brand>

        <SidebarLabel>MAIN MENU</SidebarLabel>

        <Navigation>
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <NavItem
                type="button"
                key={item.path}
                $active={isActive(item.path)}
                onClick={() => navigateTo(item.path)}
              >
                <Icon size={18} />
                <span>{item.title}</span>
              </NavItem>
            );
          })}
        </Navigation>

        <SidebarBottom>
          <HelpCard>
            <HelpIcon>
              <BriefcaseBusiness size={20} />
            </HelpIcon>

            <HelpTitle>VendorSphere</HelpTitle>

            <HelpText>
              Manage your vendors and business relationships in one place.
            </HelpText>
          </HelpCard>

          <LogoutButton type="button" onClick={handleLogout}>
            <LogOut size={18} />
            <span>Logout</span>
          </LogoutButton>
        </SidebarBottom>
      </Sidebar>

      {/* MAIN CONTENT */}

      <MainContent>
        <TopHeader>
          <HeaderLeft>
            <MobileMenu
              type="button"
              aria-label="Open menu"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu size={23} />
            </MobileMenu>

            <HeaderHeading>
              <PageTitle>{title}</PageTitle>

              <Breadcrumb>
                Home
                {breadcrumbs.map((crumb) => (
                  <React.Fragment key={crumb}>
                    <ChevronRight size={13} /> {crumb}
                  </React.Fragment>
                ))}
              </Breadcrumb>
            </HeaderHeading>
          </HeaderLeft>

          <HeaderRight>
            <NotificationPanel />

            <ProfileMenu />
          </HeaderRight>
        </TopHeader>

        <Content>
          {children}

          <Footer>
            <span>© 2026 VendorSphere. All rights reserved.</span>
            <span>Secure Vendor Management</span>
          </Footer>
        </Content>
      </MainContent>
    </PageWrapper>
  );
};

export default AppLayout;
