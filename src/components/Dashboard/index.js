
import React, { useEffect, useMemo, useState } from "react";
import styled from "styled-components";
import { useLocation, useNavigate } from "react-router-dom";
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
  LogIn,
  Menu,
  X,
  Search,
  Plus,
  ArrowUpRight,
  TrendingUp,
  Clock,
  CheckCircle2,
  AlertTriangle,
  CalendarDays,
  ChevronRight,
  LogOut,
  BriefcaseBusiness,
} from "lucide-react";

// -------------------- COLORS --------------------

const COLORS = {
  navy: "#071B2B",
  teal: "#167D8D",
  pale: "#B9E4E8",
  background: "#EEEEEE",
  white: "#FFFFFF",
  text: "#243746",
  muted: "#77858E",
  border: "#E2E8EA",
};

// -------------------- SIDEBAR MENU --------------------

const navigation = [
  
  {
    title: "Business Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Vendor Registration",
    path: "/vendor-registration",
    icon: UserPlus,
  },
  {
    title: "Vendor Directory",
    path: "/vendors",
    icon: Users,
  },
  {
    title: "Vendor Profile",
    path: "/vendor-profile",
    icon: Building2,
  },
  {
    title: "Contract Management",
    path: "/contracts",
    icon: FileText,
  },
  {
    title: "Vendor Performance Analytics",
    path: "/analytics",
    icon: BarChart3,
  },
  {
    title: "Document Management",
    path: "/documents",
    icon: FolderOpen,
  },
  {
    title: "Notifications",
    path: "/notifications",
    icon: Bell,
  },
  {
    title: "Admin Settings",
    path: "/settings",
    icon: Settings,
  },
];

// -------------------- HELPERS --------------------

const readStorage = (key) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : [];
  } catch {
    return [];
  }
};

const formatDate = (date) => {
  if (!date) return "Recently added";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Recently added";
  }

  return parsedDate.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

// -------------------- MAIN COMPONENT --------------------

const VendorDashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [vendors, setVendors] = useState([]);
  const [contracts, setContracts] = useState([]);

  const loggedInUser = useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem("loggedInUser") || "null");
    } catch {
      return null;
    }
  }, []);

  const userName =
    loggedInUser?.fullName ||
    loggedInUser?.name ||
    "Admin User";

  const companyName = loggedInUser?.company || "Your Company";

  useEffect(() => {
    setVendors(readStorage("vendors"));
    setContracts(readStorage("contracts"));
  }, []);

  const filteredVendors = useMemo(() => {
    return vendors.filter((vendor) => {
      const search = searchTerm.toLowerCase();

      return (
        (vendor.companyName || vendor.name || "")
          .toLowerCase()
          .includes(search) ||
        (vendor.category || "").toLowerCase().includes(search) ||
        (vendor.email || "").toLowerCase().includes(search)
      );
    });
  }, [vendors, searchTerm]);

  const activeVendors = vendors.filter(
    (vendor) => vendor.status?.toLowerCase() === "active"
  ).length;

  const pendingVendors = vendors.filter(
    (vendor) => vendor.status?.toLowerCase() === "pending"
  ).length;

  const approvedVendors = vendors.filter(
    (vendor) => vendor.status?.toLowerCase() === "approved"
  ).length;

  const expiringContracts = contracts.filter((contract) => {
    const endDate = new Date(
      contract.endDate || contract.expiryDate || contract.expirationDate
    );

    if (Number.isNaN(endDate.getTime())) return false;

    const daysRemaining = Math.ceil(
      (endDate - new Date()) / (1000 * 60 * 60 * 24)
    );

    return daysRemaining >= 0 && daysRemaining <= 30;
  });

  const stats = [
    {
      title: "Total Vendors",
      value: vendors.length,
      description: "Registered vendors",
      icon: Building2,
      color: COLORS.teal,
      background: "#E3F3F4",
    },
    {
      title: "Active Vendors",
      value: activeVendors,
      description: "Currently active",
      icon: CheckCircle2,
      color: "#26845D",
      background: "#E5F4EC",
    },
    {
      title: "Pending Approvals",
      value: pendingVendors,
      description: "Awaiting review",
      icon: Clock,
      color: "#C28A32",
      background: "#FFF4DF",
    },
    {
      title: "Total Contracts",
      value: contracts.length,
      description: "Contracts recorded",
      icon: FileText,
      color: "#6377B8",
      background: "#ECEFFD",
    },
  ];

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    navigate("/login");
  };

  const navigateTo = (path) => {
    if (path === "/vendor-profile") {
      navigate("/vendors");
    } else {
      navigate(path);
    }

    setSidebarOpen(false);
  };

  return (
    <PageWrapper>
      {sidebarOpen && (
        <MobileOverlay onClick={() => setSidebarOpen(false)} />
      )}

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
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            <X size={21} />
          </MobileClose>
        </Brand>

        <SidebarLabel>MAIN MENU</SidebarLabel>

        <Navigation>
          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;

            return (
              <NavItem
                key={item.path}
                $active={isActive}
                onClick={() => navigateTo(item.path)}
              >
                <Icon size={18} strokeWidth={1.9} />
                <span>{item.title}</span>
                {isActive && <ActiveIndicator />}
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

          <LogoutButton onClick={handleLogout}>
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
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
            >
              <Menu size={23} />
            </MobileMenu>

            <HeaderHeading>
              <PageTitle>Business Dashboard</PageTitle>
              <Breadcrumb>
                Home <ChevronRight size={13} /> Dashboard
              </Breadcrumb>
            </HeaderHeading>
          </HeaderLeft>

          <HeaderRight>
            <HeaderDate>
              <CalendarDays size={16} />
              {new Date().toLocaleDateString("en-IN", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })}
            </HeaderDate>

            <NotificationButton
              onClick={() => navigate("/notifications")}
              aria-label="Notifications"
            >
              <Bell size={19} />
              <NotificationDot />
            </NotificationButton>

            <ProfileArea>
              <Avatar>
                {userName.charAt(0).toUpperCase()}
              </Avatar>

              <ProfileDetails>
                <ProfileName>{userName}</ProfileName>
                <ProfileRole>Administrator</ProfileRole>
              </ProfileDetails>
            </ProfileArea>
          </HeaderRight>
        </TopHeader>

        <DashboardBody>
          {/* WELCOME SECTION */}
          <WelcomeSection>
            <WelcomeContent>
              <WelcomeTag>OVERVIEW</WelcomeTag>
              <WelcomeTitle>
                Welcome back, {userName.split(" ")[0]}!
              </WelcomeTitle>
              <WelcomeDescription>
                Here's what's happening with your vendor management activities.
              </WelcomeDescription>
              <CompanyText>{companyName}</CompanyText>
            </WelcomeContent>

            <WelcomeActions>
              <SecondaryButton
                onClick={() => navigate("/vendors")}
              >
                <Users size={17} />
                View Vendors
              </SecondaryButton>

              <PrimaryButton
                onClick={() => navigate("/vendor-registration")}
              >
                <Plus size={18} />
                Add New Vendor
              </PrimaryButton>
            </WelcomeActions>
          </WelcomeSection>

          {/* STAT CARDS */}
          <StatsGrid>
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <StatCard key={stat.title}>
                  <StatTop>
                    <StatIcon $background={stat.background} $color={stat.color}>
                      <Icon size={21} />
                    </StatIcon>

                    <StatArrow>
                      <ArrowUpRight size={17} />
                    </StatArrow>
                  </StatTop>

                  <StatValue>{stat.value}</StatValue>
                  <StatTitle>{stat.title}</StatTitle>
                  <StatDescription>{stat.description}</StatDescription>
                </StatCard>
              );
            })}
          </StatsGrid>

          {/* MIDDLE SECTION */}
          <ContentGrid>
            <Panel>
              <PanelHeader>
                <PanelHeading>
                  <PanelTitle>Vendor Overview</PanelTitle>
                  <PanelSubtitle>
                    Current vendor registration status
                  </PanelSubtitle>
                </PanelHeading>

                <TextButton onClick={() => navigate("/vendors")}>
                  View All <ChevronRight size={16} />
                </TextButton>
              </PanelHeader>

              <OverviewContent>
                <OverviewCircle>
                  <CircleInner>
                    <CircleNumber>{vendors.length}</CircleNumber>
                    <CircleLabel>Total Vendors</CircleLabel>
                  </CircleInner>
                </OverviewCircle>

                <OverviewLegend>
                  <LegendItem>
                    <LegendDot $color="#26845D" />
                    <LegendText>Active</LegendText>
                    <LegendValue>{activeVendors}</LegendValue>
                  </LegendItem>

                  <LegendItem>
                    <LegendDot $color="#C28A32" />
                    <LegendText>Pending</LegendText>
                    <LegendValue>{pendingVendors}</LegendValue>
                  </LegendItem>

                  <LegendItem>
                    <LegendDot $color="#6377B8" />
                    <LegendText>Approved</LegendText>
                    <LegendValue>{approvedVendors}</LegendValue>
                  </LegendItem>

                  <LegendItem>
                    <LegendDot $color="#B9E4E8" />
                    <LegendText>Other</LegendText>
                    <LegendValue>
                      {Math.max(
                        vendors.length -
                          activeVendors -
                          pendingVendors -
                          approvedVendors,
                        0
                      )}
                    </LegendValue>
                  </LegendItem>
                </OverviewLegend>
              </OverviewContent>
            </Panel>

            <Panel>
              <PanelHeader>
                <PanelHeading>
                  <PanelTitle>Contract Summary</PanelTitle>
                  <PanelSubtitle>
                    Contract expiry overview
                  </PanelSubtitle>
                </PanelHeading>

                <ContractIcon>
                  <FileText size={20} />
                </ContractIcon>
              </PanelHeader>

              <ContractSummary>
                <ContractNumber>{contracts.length}</ContractNumber>
                <ContractLabel>Total Contracts</ContractLabel>

                <ExpiryAlert>
                  <AlertTriangle size={19} />
                  <div>
                    <ExpiryNumber>{expiringContracts.length}</ExpiryNumber>
                    <ExpiryText>
                      Expiring within 30 days
                    </ExpiryText>
                  </div>
                </ExpiryAlert>

                <TextButton onClick={() => navigate("/contracts")}>
                  Manage Contracts <ChevronRight size={16} />
                </TextButton>
              </ContractSummary>
            </Panel>
          </ContentGrid>

          {/* RECENT VENDORS */}
          <Panel $tablePanel>
            <PanelHeader $tableHeader>
              <PanelHeading>
                <PanelTitle>Recently Registered Vendors</PanelTitle>
                <PanelSubtitle>
                  Latest vendors added to your directory
                </PanelSubtitle>
              </PanelHeading>

              <SearchBox>
                <Search size={17} />
                <SearchInput
                  type="text"
                  placeholder="Search vendors..."
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                />
              </SearchBox>
            </PanelHeader>

            <TableWrapper>
              <VendorTable>
                <thead>
                  <tr>
                    <th>Vendor Name</th>
                    <th>Category</th>
                    <th>Contact Email</th>
                    <th>Registration Date</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredVendors.length > 0 ? (
                    [...filteredVendors]
                      .sort(
                        (a, b) =>
                          new Date(b.createdAt || 0) -
                          new Date(a.createdAt || 0)
                      )
                      .slice(0, 6)
                      .map((vendor) => (
                        <tr key={vendor.id || vendor.email}>
                          <td>
                            <VendorNameCell>
                              <VendorAvatar>
                                {(vendor.companyName || vendor.name || "V")
                                  .charAt(0)
                                  .toUpperCase()}
                              </VendorAvatar>
                              <strong>
                                {vendor.companyName || vendor.name || "Unnamed Vendor"}
                              </strong>
                            </VendorNameCell>
                          </td>

                          <td>{vendor.category || "Not specified"}</td>
                          <td>{vendor.email || "—"}</td>
                          <td>{formatDate(vendor.createdAt)}</td>

                          <td>
                            <StatusBadge $status={vendor.status}>
                              {vendor.status || "Pending"}
                            </StatusBadge>
                          </td>

                          <td>
                            <ViewButton
                              onClick={() =>
                                navigate(
                                  `/vendor-profile/${encodeURIComponent(vendor.id || vendor.email)}`
                                )
                              }
                            >
                              View <ArrowUpRight size={14} />
                            </ViewButton>
                          </td>
                        </tr>
                      ))
                  ) : (
                    <tr>
                      <td colSpan="6">
                        <EmptyState>
                          <Building2 size={30} />
                          <strong>No vendors found</strong>
                          <span>
                            Register a vendor to see its details here.
                          </span>
                          <PrimaryButton
                            onClick={() => navigate("/vendor-registration")}
                          >
                            <Plus size={16} />
                            Register Vendor
                          </PrimaryButton>
                        </EmptyState>
                      </td>
                    </tr>
                  )}
                </tbody>
              </VendorTable>
            </TableWrapper>
          </Panel>

          {/* BOTTOM SECTION */}
          <BottomGrid>
            <Panel>
              <PanelHeader>
                <PanelHeading>
                  <PanelTitle>Quick Actions</PanelTitle>
                  <PanelSubtitle>
                    Access important modules quickly
                  </PanelSubtitle>
                </PanelHeading>
              </PanelHeader>

              <QuickActionsGrid>
                <QuickAction onClick={() => navigate("/vendor-registration")}>
                  <QuickIcon $color="#167D8D">
                    <UserPlus size={20} />
                  </QuickIcon>
                  <QuickActionText>
                    <strong>Register Vendor</strong>
                    <span>Add a new vendor</span>
                  </QuickActionText>
                  <ChevronRight size={17} />
                </QuickAction>

                <QuickAction onClick={() => navigate("/contracts")}>
                  <QuickIcon $color="#6377B8">
                    <FileText size={20} />
                  </QuickIcon>
                  <QuickActionText>
                    <strong>Manage Contracts</strong>
                    <span>Review agreements</span>
                  </QuickActionText>
                  <ChevronRight size={17} />
                </QuickAction>

                <QuickAction onClick={() => navigate("/analytics")}>
                  <QuickIcon $color="#26845D">
                    <TrendingUp size={20} />
                  </QuickIcon>
                  <QuickActionText>
                    <strong>Performance Analytics</strong>
                    <span>Review vendor performance</span>
                  </QuickActionText>
                  <ChevronRight size={17} />
                </QuickAction>

                <QuickAction onClick={() => navigate("/documents")}>
                  <QuickIcon $color="#C28A32">
                    <FolderOpen size={20} />
                  </QuickIcon>
                  <QuickActionText>
                    <strong>Documents</strong>
                    <span>Access vendor files</span>
                  </QuickActionText>
                  <ChevronRight size={17} />
                </QuickAction>
              </QuickActionsGrid>
            </Panel>

            <Panel>
              <PanelHeader>
                <PanelHeading>
                  <PanelTitle>Upcoming Contract Expiry</PanelTitle>
                  <PanelSubtitle>
                    Contracts ending in the next 30 days
                  </PanelSubtitle>
                </PanelHeading>

                <AlertTriangle size={20} color="#C28A32" />
              </PanelHeader>

              {expiringContracts.length > 0 ? (
                <ExpiryList>
                  {expiringContracts.slice(0, 4).map((contract, index) => (
                    <ExpiryItem key={contract.id || index}>
                      <ExpiryItemIcon>
                        <CalendarDays size={18} />
                      </ExpiryItemIcon>
                      <div>
                        <strong>
                          {contract.vendorName ||
                            contract.companyName ||
                            contract.title ||
                            "Vendor Contract"}
                        </strong>
                        <span>
                          Expires on{" "}
                          {formatDate(
                            contract.endDate ||
                              contract.expiryDate ||
                              contract.expirationDate
                          )}
                        </span>
                      </div>
                    </ExpiryItem>
                  ))}
                </ExpiryList>
              ) : (
                <NoExpiry>
                  <CheckCircle2 size={26} />
                  <strong>No upcoming expiries</strong>
                  <span>
                    No contracts expiring within the next 30 days.
                  </span>
                </NoExpiry>
              )}

              <TextButton onClick={() => navigate("/contracts")}>
                View All Contracts <ChevronRight size={16} />
              </TextButton>
            </Panel>
          </BottomGrid>

          <Footer>
            © {new Date().getFullYear()} VendorSphere Management System.
            All rights reserved.
          </Footer>
        </DashboardBody>
      </MainContent>
    </PageWrapper>
  );
};

export default VendorDashboard;

// -------------------- STYLED COMPONENTS --------------------

const PageWrapper = styled.div`
  display: flex;
  min-height: 100vh;
  background: ${COLORS.background};
  color: ${COLORS.text};
  font-family: "Inter", "Segoe UI", sans-serif;
`;

const Sidebar = styled.aside`
  width: 270px;
  min-width: 270px;
  background: ${COLORS.navy};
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

const Brand = styled.div`
  display: flex;
  align-items: center;
  gap: 11px;
  padding: 2px 9px 29px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.13);
`;

const BrandIcon = styled.div`
  width: 43px;
  height: 43px;
  border-radius: 12px;
  background: ${COLORS.teal};
  display: grid;
  place-items: center;
  flex-shrink: 0;
`;

const BrandText = styled.div`
  min-width: 0;
`;

const BrandName = styled.h2`
  margin: 0;
  font-size: 19px;
  font-weight: 750;
  letter-spacing: -0.5px;
`;

const BrandSubtitle = styled.p`
  margin: 4px 0 0;
  color: ${COLORS.pale};
  font-size: 9px;
  letter-spacing: 1.7px;
`;

const MobileClose = styled.button`
  display: none;
  margin-left: auto;
  color: white;
  background: transparent;
  border: 0;
  cursor: pointer;

  @media (max-width: 1050px) {
    display: block;
  }
`;

const SidebarLabel = styled.p`
  margin: 27px 10px 13px;
  color: #8fa5b4;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 1.5px;
`;

const Navigation = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 5px;
`;

const NavItem = styled.button`
  width: 100%;
  min-height: 43px;
  padding: 10px 11px;
  display: flex;
  align-items: center;
  gap: 12px;
  position: relative;
  border: 0;
  border-radius: 8px;
  background: ${({ $active }) =>
    $active ? "rgba(22, 125, 141, 0.25)" : "transparent"};
  color: ${({ $active }) => ($active ? "#FFFFFF" : "#B8C7D0")};
  font-size: 12px;
  font-weight: ${({ $active }) => ($active ? "650" : "450")};
  text-align: left;
  cursor: pointer;
  transition: 0.2s ease;

  &:hover {
    background: rgba(22, 125, 141, 0.2);
    color: white;
  }

  svg {
    flex-shrink: 0;
    color: ${({ $active }) => ($active ? COLORS.pale : "#91A6B4")};
  }

  span {
    line-height: 1.4;
  }
`;

const ActiveIndicator = styled.span`
  width: 3px;
  height: 23px;
  position: absolute;
  right: 0;
  top: 10px;
  border-radius: 5px 0 0 5px;
  background: ${COLORS.pale};
`;

const SidebarBottom = styled.div`
  margin-top: auto;
  padding-top: 28px;
`;

const HelpCard = styled.div`
  padding: 15px;
  margin-bottom: 15px;
  border: 1px solid rgba(185, 228, 232, 0.2);
  border-radius: 11px;
  background: rgba(185, 228, 232, 0.07);
`;

const HelpIcon = styled.div`
  color: ${COLORS.pale};
  margin-bottom: 9px;
`;

const HelpTitle = styled.h4`
  margin: 0 0 6px;
  font-size: 13px;
`;

const HelpText = styled.p`
  margin: 0;
  color: #A9BBC5;
  font-size: 10px;
  line-height: 1.6;
`;

const LogoutButton = styled.button`
  width: 100%;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  color: #D7E2E8;
  background: transparent;
  border: 0;
  border-top: 1px solid rgba(255, 255, 255, 0.13);
  cursor: pointer;
  text-align: left;
  font-size: 12px;

  &:hover {
    color: ${COLORS.pale};
  }
`;

const MobileOverlay = styled.div`
  display: none;

  @media (max-width: 1050px) {
    display: block;
    position: fixed;
    inset: 0;
    z-index: 999;
    background: rgba(0, 0, 0, 0.45);
  }
`;

const MainContent = styled.main`
  width: calc(100% - 270px);
  min-height: 100vh;
  margin-left: 270px;

  @media (max-width: 1050px) {
    width: 100%;
    margin-left: 0;
  }
`;

const TopHeader = styled.header`
  min-height: 83px;
  padding: 15px 34px;
  background: white;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  border-bottom: 1px solid ${COLORS.border};

  @media (max-width: 700px) {
    padding: 14px 17px;
  }
`;

const HeaderLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 13px;
`;

const MobileMenu = styled.button`
  display: none;
  padding: 7px;
  border: 0;
  border-radius: 7px;
  color: ${COLORS.navy};
  background: ${COLORS.background};
  cursor: pointer;

  @media (max-width: 1050px) {
    display: grid;
    place-items: center;
  }
`;

const HeaderHeading = styled.div``;

const PageTitle = styled.h1`
  margin: 0;
  color: ${COLORS.navy};
  font-size: 20px;
  font-weight: 750;

  @media (max-width: 500px) {
    font-size: 16px;
  }
`;

const Breadcrumb = styled.div`
  display: flex;
  align-items: center;
  gap: 5px;
  margin-top: 6px;
  color: ${COLORS.muted};
  font-size: 11px;
`;

const HeaderRight = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;

  @media (max-width: 700px) {
    gap: 10px;
  }
`;

const HeaderDate = styled.div`
  display: flex;
  align-items: center;
  gap: 7px;
  color: ${COLORS.muted};
  font-size: 11px;

  @media (max-width: 550px) {
    display: none;
  }
`;

const NotificationButton = styled.button`
  width: 37px;
  height: 37px;
  display: grid;
  place-items: center;
  position: relative;
  border: 1px solid ${COLORS.border};
  border-radius: 9px;
  color: ${COLORS.navy};
  background: white;
  cursor: pointer;

  &:hover {
    background: ${COLORS.pale};
  }
`;

const NotificationDot = styled.span`
  width: 7px;
  height: 7px;
  position: absolute;
  top: 7px;
  right: 7px;
  border-radius: 50%;
  background: #E56B62;
`;

const ProfileArea = styled.div`
  display: flex;
  align-items: center;
  gap: 9px;
`;

const Avatar = styled.div`
  width: 38px;
  height: 38px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  color: white;
  background: ${COLORS.teal};
  font-weight: 700;
`;

const ProfileDetails = styled.div`
  @media (max-width: 500px) {
    display: none;
  }
`;

const ProfileName = styled.p`
  margin: 0;
  color: ${COLORS.navy};
  font-size: 12px;
  font-weight: 700;
`;

const ProfileRole = styled.p`
  margin: 4px 0 0;
  color: ${COLORS.muted};
  font-size: 10px;
`;

const DashboardBody = styled.div`
  max-width: 1600px;
  margin: auto;
  padding: 27px 34px 20px;

  @media (max-width: 700px) {
    padding: 20px 15px;
  }
`;

const WelcomeSection = styled.section`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  padding: 25px 27px;
  border-radius: 13px;
  background: ${COLORS.navy};
  color: white;
  position: relative;
  overflow: hidden;

  &::after {
    content: "";
    width: 220px;
    height: 220px;
    position: absolute;
    right: 18%;
    top: -130px;
    border: 1px solid rgba(185, 228, 232, 0.14);
    border-radius: 50%;
    box-shadow: 0 0 0 25px rgba(185, 228, 232, 0.035),
      0 0 0 50px rgba(185, 228, 232, 0.025);
    pointer-events: none;
  }

  @media (max-width: 750px) {
    flex-direction: column;
    align-items: flex-start;
  }
`;

const WelcomeContent = styled.div`
  position: relative;
  z-index: 1;
`;

const WelcomeTag = styled.span`
  color: ${COLORS.pale};
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 1.8px;
`;

const WelcomeTitle = styled.h2`
  margin: 9px 0 7px;
  font-size: 25px;
  font-weight: 750;

  @media (max-width: 500px) {
    font-size: 21px;
  }
`;

const WelcomeDescription = styled.p`
  margin: 0;
  color: #C1CFD7;
  font-size: 12px;
  line-height: 1.6;
`;

const CompanyText = styled.p`
  margin: 12px 0 0;
  color: ${COLORS.pale};
  font-size: 11px;
  font-weight: 600;
`;

const WelcomeActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  position: relative;
  z-index: 1;
`;

const PrimaryButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 11px 15px;
  border: 1px solid ${COLORS.teal};
  border-radius: 8px;
  color: white;
  background: ${COLORS.teal};
  font-size: 11px;
  font-weight: 650;
  cursor: pointer;
  transition: 0.2s ease;

  &:hover {
    background: #116B78;
    transform: translateY(-1px);
  }
`;

const SecondaryButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 11px 15px;
  border: 1px solid rgba(185, 228, 232, 0.4);
  border-radius: 8px;
  color: white;
  background: rgba(255, 255, 255, 0.07);
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    background: rgba(255, 255, 255, 0.15);
  }
`;

const StatsGrid = styled.section`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 17px;
  margin: 23px 0;

  @media (max-width: 1050px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 450px) {
    gap: 10px;
  }
`;

const StatCard = styled.div`
  min-width: 0;
  padding: 19px;
  border: 1px solid ${COLORS.border};
  border-radius: 11px;
  background: white;
  transition: 0.2s ease;

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 22px rgba(7, 27, 43, 0.06);
  }

  @media (max-width: 450px) {
    padding: 13px;
  }
`;

const StatTop = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const StatIcon = styled.div`
  width: 42px;
  height: 42px;
  display: grid;
  place-items: center;
  border-radius: 10px;
  background: ${({ $background }) => $background};
  color: ${({ $color }) => $color};
`;

const StatArrow = styled.div`
  color: #9BAAB1;
`;

const StatValue = styled.h2`
  margin: 17px 0 3px;
  color: ${COLORS.navy};
  font-size: 27px;
  font-weight: 750;
`;

const StatTitle = styled.p`
  margin: 0;
  color: ${COLORS.text};
  font-size: 12px;
  font-weight: 650;
`;

const StatDescription = styled.p`
  margin: 6px 0 0;
  color: ${COLORS.muted};
  font-size: 10px;
`;

const ContentGrid = styled.section`
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 17px;
  margin-bottom: 18px;

  @media (max-width: 850px) {
    grid-template-columns: 1fr;
  }
`;

const Panel = styled.section`
  min-width: 0;
  padding: 20px;
  border: 1px solid ${COLORS.border};
  border-radius: 11px;
  background: white;
  margin-bottom: ${({ $tablePanel }) => ($tablePanel ? "18px" : "0")};

  @media (max-width: 500px) {
    padding: 15px;
  }
`;

const PanelHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-bottom: 19px;

  @media (max-width: 600px) {
    flex-wrap: wrap;
  }
`;

const PanelHeading = styled.div``;

const PanelTitle = styled.h3`
  margin: 0;
  color: ${COLORS.navy};
  font-size: 14px;
  font-weight: 750;
`;

const PanelSubtitle = styled.p`
  margin: 6px 0 0;
  color: ${COLORS.muted};
  font-size: 10px;
`;

const TextButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 5px 0;
  border: 0;
  background: transparent;
  color: ${COLORS.teal};
  font-size: 10px;
  font-weight: 700;
  white-space: nowrap;
  cursor: pointer;

  &:hover {
    color: ${COLORS.navy};
  }
`;

const OverviewContent = styled.div`
  display: flex;
  justify-content: space-around;
  align-items: center;
  gap: 25px;
  padding: 8px 0;

  @media (max-width: 500px) {
    flex-direction: column;
  }
`;

const OverviewCircle = styled.div`
  width: 155px;
  height: 155px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: conic-gradient(
    #26845D 0deg 90deg,
    #C28A32 90deg 180deg,
    #6377B8 180deg 270deg,
    ${COLORS.pale} 270deg 360deg
  );
  position: relative;

  &::before {
    content: "";
    position: absolute;
    inset: 13px;
    border-radius: 50%;
    background: white;
  }
`;

const CircleInner = styled.div`
  position: relative;
  z-index: 1;
  text-align: center;
`;

const CircleNumber = styled.div`
  color: ${COLORS.navy};
  font-size: 28px;
  font-weight: 750;
`;

const CircleLabel = styled.div`
  margin-top: 3px;
  color: ${COLORS.muted};
  font-size: 10px;
`;

const OverviewLegend = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
  flex: 1;
`;

const LegendItem = styled.div`
  display: flex;
  align-items: center;
  gap: 9px;
`;

const LegendDot = styled.span`
  width: 9px;
  height: 9px;
  flex-shrink: 0;
  border-radius: 50%;
  background: ${({ $color }) => $color};
`;

const LegendText = styled.span`
  color: ${COLORS.muted};
  font-size: 11px;
  flex: 1;
`;

const LegendValue = styled.strong`
  color: ${COLORS.navy};
  font-size: 12px;
`;

const ContractIcon = styled.div`
  width: 39px;
  height: 39px;
  display: grid;
  place-items: center;
  border-radius: 10px;
  color: ${COLORS.teal};
  background: #E3F3F4;
`;

const ContractSummary = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
`;

const ContractNumber = styled.h2`
  margin: 4px 0 0;
  color: ${COLORS.navy};
  font-size: 34px;
`;

const ContractLabel = styled.p`
  margin: 3px 0 17px;
  color: ${COLORS.muted};
  font-size: 11px;
`;

const ExpiryAlert = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 13px;
  margin-bottom: 17px;
  border: 1px solid #F1E5C9;
  border-radius: 9px;
  color: #B47C25;
  background: #FFF9EC;
`;

const ExpiryNumber = styled.strong`
  display: block;
  color: #9D6B1E;
  font-size: 18px;
`;

const ExpiryText = styled.span`
  display: block;
  margin-top: 3px;
  color: #9D7B45;
  font-size: 10px;
`;

const TableWrapper = styled.div`
  width: 100%;
  overflow-x: auto;
`;

const VendorTable = styled.table`
  width: 100%;
  min-width: 780px;
  border-collapse: collapse;

  th {
    padding: 12px 11px;
    background: #F5F8F9;
    color: #71818B;
    font-size: 10px;
    font-weight: 700;
    text-align: left;
    white-space: nowrap;
  }

  td {
    padding: 13px 11px;
    border-bottom: 1px solid #EDF0F1;
    color: ${COLORS.text};
    font-size: 10px;
    white-space: nowrap;
  }

  tbody tr:last-child td {
    border-bottom: 0;
  }

  tbody tr:hover {
    background: #FAFCFC;
  }
`;

const VendorNameCell = styled.div`
  display: flex;
  align-items: center;
  gap: 9px;

  strong {
    color: ${COLORS.navy};
    font-size: 10px;
  }
`;

const VendorAvatar = styled.div`
  width: 30px;
  height: 30px;
  display: grid;
  place-items: center;
  flex-shrink: 0;
  border-radius: 8px;
  background: ${COLORS.pale};
  color: ${COLORS.navy};
  font-size: 11px;
  font-weight: 750;
`;

const StatusBadge = styled.span`
  display: inline-block;
  padding: 5px 9px;
  border-radius: 20px;
  color: ${({ $status }) => {
    const status = ($status || "pending").toLowerCase();
    if (status === "active" || status === "approved") return "#23734D";
    if (status === "rejected" || status === "inactive") return "#B64B4B";
    return "#A47624";
  }};
  background: ${({ $status }) => {
    const status = ($status || "pending").toLowerCase();
    if (status === "active" || status === "approved") return "#E7F5EC";
    if (status === "rejected" || status === "inactive") return "#FCECEC";
    return "#FFF4DF";
  }};
  font-size: 9px;
  font-weight: 700;
`;

const ViewButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  border: 0;
  color: ${COLORS.teal};
  background: transparent;
  font-size: 10px;
  font-weight: 700;
  cursor: pointer;
`;

const EmptyState = styled.div`
  min-height: 220px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 9px;
  color: ${COLORS.muted};
  text-align: center;

  svg {
    color: ${COLORS.teal};
  }

  strong {
    color: ${COLORS.navy};
    font-size: 13px;
  }

  span {
    font-size: 11px;
  }
`;

const BottomGrid = styled.section`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 17px;

  @media (max-width: 850px) {
    grid-template-columns: 1fr;
  }
`;

const QuickActionsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 11px;

  @media (max-width: 500px) {
    grid-template-columns: 1fr;
  }
`;

const QuickAction = styled.button`
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  padding: 12px 10px;
  border: 1px solid ${COLORS.border};
  border-radius: 9px;
  background: white;
  text-align: left;
  cursor: pointer;
  transition: 0.2s ease;

  &:hover {
    border-color: ${COLORS.teal};
    background: #F6FBFB;
  }

  > svg {
    margin-left: auto;
    flex-shrink: 0;
    color: #9AA9B0;
  }
`;

const QuickIcon = styled.div`
  width: 36px;
  height: 36px;
  display: grid;
  place-items: center;
  flex-shrink: 0;
  border-radius: 8px;
  color: ${({ $color }) => $color};
  background: #F0F6F6;
`;

const QuickActionText = styled.div`
  min-width: 0;

  strong {
    display: block;
    color: ${COLORS.navy};
    font-size: 10px;
  }

  span {
    display: block;
    margin-top: 5px;
    color: ${COLORS.muted};
    font-size: 9px;
  }
`;

const ExpiryList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 13px;
  margin-bottom: 17px;
`;

const ExpiryItem = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;

  strong {
    display: block;
    color: ${COLORS.navy};
    font-size: 11px;
  }

  span {
    display: block;
    margin-top: 5px;
    color: ${COLORS.muted};
    font-size: 9px;
  }
`;

const ExpiryItemIcon = styled.div`
  width: 34px;
  height: 34px;
  display: grid;
  place-items: center;
  flex-shrink: 0;
  border-radius: 8px;
  color: #B47C25;
  background: #FFF4DF;
`;

const NoExpiry = styled.div`
  min-height: 120px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: #26845D;
  text-align: center;

  strong {
    color: ${COLORS.navy};
    font-size: 12px;
  }

  span {
    color: ${COLORS.muted};
    font-size: 10px;
  }
`;

const SearchBox = styled.div`
  width: 220px;
  height: 36px;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 10px;
  border: 1px solid ${COLORS.border};
  border-radius: 7px;
  color: ${COLORS.muted};

  @media (max-width: 600px) {
    width: 100%;
  }
`;

const SearchInput = styled.input`
  width: 100%;
  min-width: 0;
  border: 0;
  outline: 0;
  color: ${COLORS.text};
  background: transparent;
  font-size: 10px;

  &::placeholder {
    color: #9BA8AE;
  }
`;

const Footer = styled.footer`
  padding: 23px 0 5px;
  color: ${COLORS.muted};
  font-size: 10px;
  text-align: center;
`;
