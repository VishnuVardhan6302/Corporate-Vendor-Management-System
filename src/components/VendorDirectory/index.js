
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
  Menu,
  X,
  LogOut,
  BriefcaseBusiness,
  Search,
  Plus,
  Filter,
  Eye,
  MapPin,
  Mail,
  Phone,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  AlertCircle,
  Star,
  Download,
  SlidersHorizontal,
} from "lucide-react";

// ---------------- NAVIGATION ----------------

const navigation = [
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

// ---------------- HELPERS ----------------

const readStorage = (key) => {
  try {
    const data = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
};

const formatDate = (date) => {
  if (!date) return "Recently added";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) return "Recently added";

  return parsed.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const getVendorName = (vendor) =>
  vendor.companyName || vendor.name || "Unnamed Vendor";

const getVendorStatus = (vendor) =>
  vendor.status || "Pending";

const getVendorId = (vendor) =>
  vendor.id || vendor.email;

// ---------------- COMPONENT ----------------

const VendorDirectory = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [vendors, setVendors] = useState([]);
  const [contracts, setContracts] = useState([]);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [showFilters, setShowFilters] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 6;

  // ---------------- USER ----------------

  const loggedInUser = useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem("loggedInUser") || "null");
    } catch {
      return null;
    }
  }, []);

  const userName = loggedInUser?.fullName ||
    loggedInUser?.name ||
    "Admin User";

  // ---------------- LOAD DATA ----------------

  const loadData = () => {
    setVendors(readStorage("vendors"));
    setContracts(readStorage("contracts"));
  };

  useEffect(() => {
    loadData();

    window.addEventListener("focus", loadData);
    window.addEventListener("storage", loadData);

    return () => {
      window.removeEventListener("focus", loadData);
      window.removeEventListener("storage", loadData);
    };
  }, []);

  // Refresh when navigating back to this page.
  useEffect(() => {
    loadData();
  }, [location.pathname]);

  // ---------------- STATISTICS ----------------

  const activeVendors = vendors.filter(
    (vendor) => getVendorStatus(vendor).toLowerCase() === "active"
  ).length;

  const pendingVendors = vendors.filter(
    (vendor) => getVendorStatus(vendor).toLowerCase() === "pending"
  ).length;

  const inactiveVendors = vendors.filter(
    (vendor) => getVendorStatus(vendor).toLowerCase() === "inactive"
  ).length;

  const stats = [
    {
      title: "Total Vendors",
      value: vendors.length,
      description: "All registered vendors",
      icon: Building2,
      color: "#167D8D",
      background: "#E3F3F4",
    },
    {
      title: "Active Vendors",
      value: activeVendors,
      description: "Currently active partners",
      icon: CheckCircle2,
      color: "#26845D",
      background: "#E5F4EC",
    },
    {
      title: "Pending Approval",
      value: pendingVendors,
      description: "Awaiting verification",
      icon: Clock,
      color: "#C28A32",
      background: "#FFF4DF",
    },
    {
      title: "Inactive Vendors",
      value: inactiveVendors,
      description: "Currently inactive",
      icon: AlertCircle,
      color: "#6377B8",
      background: "#ECEFFD",
    },
  ];

  // ---------------- CATEGORY OPTIONS ----------------

  const categories = useMemo(
    () => [
      ...new Set(
        vendors
          .map((vendor) => vendor.category)
          .filter(Boolean)
      ),
    ],
    [vendors]
  );

  // ---------------- FILTERING ----------------

  const filteredVendors = useMemo(() => {
    return vendors.filter((vendor) => {
      const search = searchTerm.toLowerCase();

      const matchesSearch =
        getVendorName(vendor).toLowerCase().includes(search) ||
        (vendor.contactPerson || "").toLowerCase().includes(search) ||
        (vendor.email || "").toLowerCase().includes(search) ||
        (vendor.category || "").toLowerCase().includes(search) ||
        (vendor.city || "").toLowerCase().includes(search);

      const matchesStatus =
        statusFilter === "All" ||
        getVendorStatus(vendor).toLowerCase() ===
          statusFilter.toLowerCase();

      const matchesCategory =
        categoryFilter === "All" ||
        vendor.category === categoryFilter;

      return matchesSearch && matchesStatus && matchesCategory;
    });
  }, [vendors, searchTerm, statusFilter, categoryFilter]);

  // ---------------- PAGINATION ----------------

  const totalPages = Math.ceil(filteredVendors.length / itemsPerPage);

  const currentVendors = filteredVendors.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, statusFilter, categoryFilter]);

  // ---------------- NAVIGATION ----------------

  const navigateTo = (path) => {
    navigate(path);
    setSidebarOpen(false);
  };

  const viewProfile = (vendor) => {
    navigate(
      `/vendor-profile/${encodeURIComponent(getVendorId(vendor))}`,
      { state: { vendor } }
    );
  };

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    navigate("/login");
  };

  // ---------------- CONTRACT COUNT ----------------

  const getContractCount = (vendor) => {
    return contracts.filter((contract) => {
      const vendorId =
        contract.vendorId ||
        contract.vendor?.id;

      const vendorEmail =
        contract.vendorEmail ||
        contract.email ||
        contract.vendor?.email;

      return (
        (vendorId && vendorId === getVendorId(vendor)) ||
        (vendorEmail && vendorEmail === vendor.email)
      );
    }).length;
  };

  // ---------------- CSV EXPORT ----------------

  const exportVendors = () => {
    if (!filteredVendors.length) return;

    const headers = [
      "Vendor ID",
      "Company Name",
      "Contact Person",
      "Email",
      "Phone",
      "Category",
      "City",
      "Status",
    ];

    const rows = filteredVendors.map((vendor) => [
      getVendorId(vendor),
      getVendorName(vendor),
      vendor.contactPerson || "",
      vendor.email || "",
      vendor.phone || "",
      vendor.category || "",
      vendor.city || "",
      getVendorStatus(vendor),
    ]);

    const escapeCSV = (value) =>
      `"${String(value ?? "").replace(/"/g, '""')}"`;

    const csv = [
      headers,
      ...rows,
    ]
      .map((row) => row.map(escapeCSV).join(","))
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "vendors-directory.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  // ---------------- RENDER ----------------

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

          <MobileClose onClick={() => setSidebarOpen(false)}>
            <X size={21} />
          </MobileClose>
        </Brand>

        <SidebarLabel>MAIN MENU</SidebarLabel>

        <Navigation>
          {navigation.map((item) => {
            const Icon = item.icon;
            const active = location.pathname === item.path;

            return (
              <NavItem
                key={item.path}
                $active={active}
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

          <LogoutButton onClick={handleLogout}>
            <LogOut size={18} />
            <span>Logout</span>
          </LogoutButton>
        </SidebarBottom>
      </Sidebar>

      {/* MAIN CONTENT */}

      <MainContent>
        {/* HEADER */}

        <TopHeader>
          <HeaderLeft>
            <MobileMenu onClick={() => setSidebarOpen(true)}>
              <Menu size={23} />
            </MobileMenu>

            <HeaderHeading>
              <PageTitle>Vendor Directory</PageTitle>

              <Breadcrumb>
                Home <ChevronRight size={13} /> Vendor Management
                <ChevronRight size={13} /> Directory
              </Breadcrumb>
            </HeaderHeading>
          </HeaderLeft>

          <HeaderRight>
            <NotificationButton
              onClick={() => navigateTo("/notifications")}
            >
              <Bell size={19} />
            </NotificationButton>

            <ProfileArea>
              <Avatar>{userName.charAt(0).toUpperCase()}</Avatar>

              <ProfileDetails>
                <ProfileName>{userName}</ProfileName>
                <ProfileRole>Administrator</ProfileRole>
              </ProfileDetails>
            </ProfileArea>
          </HeaderRight>
        </TopHeader>

        <Content>
          {/* PAGE HEADING */}

          <WelcomeSection>
            <WelcomeContent>
              <Eyebrow>VENDOR MANAGEMENT</Eyebrow>

              <WelcomeTitle>Vendor Directory</WelcomeTitle>

              <WelcomeDescription>
                Manage, search, and monitor all your registered business
                partners from one centralized directory.
              </WelcomeDescription>
            </WelcomeContent>

            <WelcomeActions>
              <SecondaryButton onClick={exportVendors}>
                <Download size={17} />
                Export Vendors
              </SecondaryButton>

              <PrimaryButton
                onClick={() => navigateTo("/vendor-registration")}
              >
                <Plus size={18} />
                Add New Vendor
              </PrimaryButton>
            </WelcomeActions>
          </WelcomeSection>

          {/* STATISTICS */}

          <StatsGrid>
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <StatCard key={stat.title}>
                  <StatTop>
                    <StatIcon
                      $background={stat.background}
                      $color={stat.color}
                    >
                      <Icon size={21} />
                    </StatIcon>
                  </StatTop>

                  <StatValue>{stat.value}</StatValue>
                  <StatTitle>{stat.title}</StatTitle>
                  <StatDescription>{stat.description}</StatDescription>
                </StatCard>
              );
            })}
          </StatsGrid>

          {/* DIRECTORY PANEL */}

          <DirectoryPanel>
            <PanelHeader>
              <div>
                <PanelTitle>All Registered Vendors</PanelTitle>

                <PanelSubtitle>
                  Browse and manage your organization's vendor database.
                </PanelSubtitle>
              </div>

              <TotalBadge>
                {filteredVendors.length} Vendors
              </TotalBadge>
            </PanelHeader>

            {/* SEARCH AND FILTER */}

            <Toolbar>
              <SearchWrapper>
                <Search size={18} />

                <SearchInput
                  placeholder="Search by vendor name, email, category..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </SearchWrapper>

              <FilterButton
                $active={showFilters}
                onClick={() => setShowFilters(!showFilters)}
              >
                <SlidersHorizontal size={17} />
                Filters
                <FilterCount>
                  {(statusFilter !== "All" ? 1 : 0) +
                    (categoryFilter !== "All" ? 1 : 0)}
                </FilterCount>
              </FilterButton>

              <ClearButton
                onClick={() => {
                  setSearchTerm("");
                  setStatusFilter("All");
                  setCategoryFilter("All");
                }}
              >
                Clear All
              </ClearButton>
            </Toolbar>

            {showFilters && (
              <FilterPanel>
                <FilterGroup>
                  <FilterLabel>Vendor Status</FilterLabel>

                  <FilterSelect
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                  >
                    <option value="All">All Statuses</option>
                    <option value="Active">Active</option>
                    <option value="Pending">Pending</option>
                    <option value="Approved">Approved</option>
                    <option value="Inactive">Inactive</option>
                  </FilterSelect>
                </FilterGroup>

                <FilterGroup>
                  <FilterLabel>Business Category</FilterLabel>

                  <FilterSelect
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                  >
                    <option value="All">All Categories</option>

                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </FilterSelect>
                </FilterGroup>
              </FilterPanel>
            )}

            {/* TABLE */}

            <TableWrapper>
              <VendorTable>
                <thead>
                  <tr>
                    <th>VENDOR DETAILS</th>
                    <th>CATEGORY</th>
                    <th>CONTACT INFORMATION</th>
                    <th>LOCATION</th>
                    <th>CONTRACTS</th>
                    <th>STATUS</th>
                    <th>ACTIONS</th>
                  </tr>
                </thead>

                <tbody>
                  {currentVendors.length > 0 ? (
                    currentVendors.map((vendor) => (
                      <tr key={getVendorId(vendor)}>
                        <td>
                          <VendorCell>
                            <VendorAvatar>
                              {getVendorName(vendor)
                                .charAt(0)
                                .toUpperCase()}
                            </VendorAvatar>

                            <VendorInfo>
                              <VendorName>
                                {getVendorName(vendor)}
                              </VendorName>

                              <VendorId>
                                ID: {getVendorId(vendor)}
                              </VendorId>
                            </VendorInfo>
                          </VendorCell>
                        </td>

                        <td>
                          <CategoryBadge>
                            {vendor.category || "Not specified"}
                          </CategoryBadge>
                        </td>

                        <td>
                          <ContactInfo>
                            <ContactLine>
                              <Mail size={14} />
                              {vendor.email || "Not available"}
                            </ContactLine>

                            <ContactLine>
                              <Phone size={14} />
                              {vendor.phone || "Not available"}
                            </ContactLine>
                          </ContactInfo>
                        </td>

                        <td>
                          <LocationText>
                            <MapPin size={15} />
                            {[
                              vendor.city,
                              vendor.state,
                            ].filter(Boolean).join(", ") || "Not specified"}
                          </LocationText>
                        </td>

                        <td>
                          <ContractCount
                            onClick={() =>
                              navigate(
                                `/contracts?vendorId=${encodeURIComponent(
                                  getVendorId(vendor)
                                )}`
                              )
                            }
                          >
                            <FileText size={15} />
                            {getContractCount(vendor)}
                          </ContractCount>
                        </td>

                        <td>
                          <StatusBadge $status={getVendorStatus(vendor)}>
                            <StatusDot $status={getVendorStatus(vendor)} />
                            {getVendorStatus(vendor)}
                          </StatusBadge>
                        </td>

                        <td>
                          <ActionGroup>
                            <ActionButton
                              title="View Vendor Profile"
                              onClick={() => viewProfile(vendor)}
                            >
                              <Eye size={17} />
                            </ActionButton>

                            <ActionButton
                              title="View Vendor Analytics"
                              onClick={() =>
                                navigate(
                                  `/analytics?vendorId=${encodeURIComponent(
                                    getVendorId(vendor)
                                  )}`
                                )
                              }
                            >
                              <BarChart3 size={17} />
                            </ActionButton>

                            <ActionButton
                              title="View Vendor Documents"
                              onClick={() =>
                                navigate(
                                  `/documents?vendorId=${encodeURIComponent(
                                    getVendorId(vendor)
                                  )}`
                                )
                              }
                            >
                              <FolderOpen size={17} />
                            </ActionButton>
                          </ActionGroup>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="7">
                        <EmptyState>
                          <EmptyIcon>
                            <Building2 size={32} />
                          </EmptyIcon>

                          <EmptyTitle>No Vendors Found</EmptyTitle>

                          <EmptyText>
                            {vendors.length === 0
                              ? "You haven't registered any vendors yet. Start by adding your first business partner."
                              : "No vendors match your current search or filter criteria."}
                          </EmptyText>

                          {vendors.length === 0 && (
                            <PrimaryButton
                              onClick={() =>
                                navigateTo("/vendor-registration")
                              }
                            >
                              <Plus size={17} />
                              Register Your First Vendor
                            </PrimaryButton>
                          )}
                        </EmptyState>
                      </td>
                    </tr>
                  )}
                </tbody>
              </VendorTable>
            </TableWrapper>

            {/* PAGINATION */}

            {filteredVendors.length > 0 && (
              <Pagination>
                <PaginationInfo>
                  Showing{" "}
                  {(currentPage - 1) * itemsPerPage + 1} to{" "}
                  {Math.min(
                    currentPage * itemsPerPage,
                    filteredVendors.length
                  )}{" "}
                  of {filteredVendors.length} vendors
                </PaginationInfo>

                <PaginationActions>
                  <PageButton
                    disabled={currentPage === 1}
                    onClick={() =>
                      setCurrentPage((prev) => Math.max(prev - 1, 1))
                    }
                  >
                    <ChevronLeft size={17} />
                  </PageButton>

                  {Array.from(
                    { length: totalPages },
                    (_, index) => index + 1
                  ).map((page) => (
                    <PageButton
                      key={page}
                      $active={currentPage === page}
                      onClick={() => setCurrentPage(page)}
                    >
                      {page}
                    </PageButton>
                  ))}

                  <PageButton
                    disabled={currentPage === totalPages}
                    onClick={() =>
                      setCurrentPage((prev) =>
                        Math.min(prev + 1, totalPages)
                      )
                    }
                  >
                    <ChevronRight size={17} />
                  </PageButton>
                </PaginationActions>
              </Pagination>
            )}
          </DirectoryPanel>

          {/* QUICK ACTIONS */}

          <QuickActionsPanel>
            <QuickHeading>Vendor Management Shortcuts</QuickHeading>

            <QuickGrid>
              <QuickCard
                onClick={() => navigateTo("/vendor-registration")}
              >
                <QuickIcon $color="#167D8D">
                  <UserPlus size={21} />
                </QuickIcon>

                <div>
                  <QuickTitle>Register Vendor</QuickTitle>
                  <QuickDescription>
                    Add a new business partner
                  </QuickDescription>
                </div>

                <ArrowUpRight size={18} />
              </QuickCard>

              <QuickCard onClick={() => navigateTo("/contracts")}>
                <QuickIcon $color="#6377B8">
                  <FileText size={21} />
                </QuickIcon>

                <div>
                  <QuickTitle>Manage Contracts</QuickTitle>
                  <QuickDescription>
                    Review vendor agreements
                  </QuickDescription>
                </div>

                <ArrowUpRight size={18} />
              </QuickCard>

              <QuickCard onClick={() => navigateTo("/analytics")}>
                <QuickIcon $color="#26845D">
                  <BarChart3 size={21} />
                </QuickIcon>

                <div>
                  <QuickTitle>Performance Analytics</QuickTitle>
                  <QuickDescription>
                    Monitor vendor performance
                  </QuickDescription>
                </div>

                <ArrowUpRight size={18} />
              </QuickCard>

              <QuickCard onClick={() => navigateTo("/documents")}>
                <QuickIcon $color="#C28A32">
                  <FolderOpen size={21} />
                </QuickIcon>

                <div>
                  <QuickTitle>Vendor Documents</QuickTitle>
                  <QuickDescription>
                    Access business documents
                  </QuickDescription>
                </div>

                <ArrowUpRight size={18} />
              </QuickCard>
            </QuickGrid>
          </QuickActionsPanel>

          <Footer>
            <span>© 2026 VendorSphere. All rights reserved.</span>
            <span>Secure Vendor Management</span>
          </Footer>
        </Content>
      </MainContent>
    </PageWrapper>
  );
};

export default VendorDirectory;

// ==================================================
// STYLED COMPONENTS
// ==================================================

const PageWrapper = styled.div`
  display: flex;
  min-height: 100vh;
  background: #EEEEEE;
  font-family: "Inter", "Segoe UI", sans-serif;
`;

const MobileOverlay = styled.div`
  display: none;

  @media (max-width: 900px) {
    display: block;
    position: fixed;
    inset: 0;
    background: rgba(7, 27, 43, 0.65);
    z-index: 90;
  }
`;

const Sidebar = styled.aside`
  width: 260px;
  min-width: 260px;
  height: 100vh;
  position: sticky;
  top: 0;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  padding: 24px 16px 18px;
  background: #071B2B;
  color: #EEEEEE;
  z-index: 100;
  transition: transform 0.3s ease;

  @media (max-width: 900px) {
    position: fixed;
    left: 0;
    top: 0;
    width: 275px;
    transform: ${({ $open }) =>
      $open ? "translateX(0)" : "translateX(-100%)"};
  }
`;

const Brand = styled.div`
  display: flex;
  align-items: center;
  gap: 11px;
  padding: 2px 5px 28px;
`;

const BrandIcon = styled.div`
  width: 43px;
  height: 43px;
  border-radius: 12px;
  background: #167D8D;
  display: grid;
  place-items: center;
  color: white;
  flex-shrink: 0;
`;

const BrandText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const BrandName = styled.h2`
  font-size: 19px;
  font-weight: 750;
  margin: 0;
  color: white;
`;

const BrandSubtitle = styled.span`
  font-size: 8px;
  letter-spacing: 2px;
  color: #B9E4E8;
  font-weight: 700;
`;

const MobileClose = styled.button`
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

const SidebarLabel = styled.div`
  font-size: 10px;
  letter-spacing: 1.6px;
  color: #8DA3B0;
  font-weight: 700;
  padding: 12px 12px;
`;

const Navigation = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 7px;
`;

const NavItem = styled.button`
  width: 100%;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 13px 12px;
  border: none;
  border-radius: 8px;
  background: ${({ $active }) => $active ? "#167D8D" : "transparent"};
  color: ${({ $active }) => $active ? "#FFFFFF" : "#C4D0D7"};
  font-size: 12px;
  font-weight: ${({ $active }) => $active ? 700 : 500};
  text-align: left;
  cursor: pointer;
  transition: 0.2s;

  &:hover {
    background: #12364A;
    color: white;
  }

  span {
    flex: 1;
  }
`;

const SidebarBottom = styled.div`
  margin-top: auto;
  padding-top: 25px;
`;

const HelpCard = styled.div`
  background: #102D40;
  padding: 17px;
  border-radius: 12px;
  margin-bottom: 18px;
`;

const HelpIcon = styled.div`
  color: #B9E4E8;
  margin-bottom: 10px;
`;

const HelpTitle = styled.h4`
  margin: 0 0 7px;
  color: white;
  font-size: 13px;
`;

const HelpText = styled.p`
  margin: 0;
  font-size: 11px;
  line-height: 1.6;
  color: #A9BBC5;
`;

const LogoutButton = styled.button`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 13px 12px;
  width: 100%;
  border: none;
  background: transparent;
  color: #E6B6B6;
  cursor: pointer;
  font-size: 13px;
  border-radius: 8px;

  &:hover {
    background: #183448;
  }
`;

const MainContent = styled.main`
  flex: 1;
  min-width: 0;
`;

const TopHeader = styled.header`
  min-height: 82px;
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

const HeaderLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 13px;
`;

const MobileMenu = styled.button`
  display: none;
  border: none;
  background: transparent;
  color: #071B2B;
  cursor: pointer;

  @media (max-width: 900px) {
    display: block;
  }
`;

const HeaderHeading = styled.div``;

const PageTitle = styled.h2`
  font-size: 18px;
  color: #243746;
  margin: 0 0 6px;
  font-weight: 750;
`;

const Breadcrumb = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  color: #88949B;
  font-size: 11px;
`;

const HeaderRight = styled.div`
  display: flex;
  align-items: center;
  gap: 22px;
`;

const NotificationButton = styled.button`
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

const ProfileArea = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

const Avatar = styled.div`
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

const ProfileDetails = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;

  @media (max-width: 500px) {
    display: none;
  }
`;

const ProfileName = styled.strong`
  font-size: 12px;
  color: #243746;
`;

const ProfileRole = styled.span`
  font-size: 10px;
  color: #82919A;
`;

const Content = styled.div`
  padding: 30px 35px;
  max-width: 1700px;
  margin: auto;

  @media (max-width: 700px) {
    padding: 20px 14px;
  }
`;

const WelcomeSection = styled.div`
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

const WelcomeContent = styled.div``;

const Eyebrow = styled.span`
  color: #167D8D;
  font-size: 10px;
  font-weight: 750;
  letter-spacing: 1.7px;
`;

const WelcomeTitle = styled.h1`
  margin: 8px 0;
  font-size: clamp(23px, 3vw, 29px);
  color: #071B2B;
  font-weight: 750;
`;

const WelcomeDescription = styled.p`
  margin: 0;
  color: #78868E;
  font-size: 13px;
  line-height: 1.6;
`;

const WelcomeActions = styled.div`
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
`;

const PrimaryButton = styled.button`
  border: none;
  background: #167D8D;
  color: white;
  padding: 12px 17px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-size: 12px;
  font-weight: 650;
  cursor: pointer;
  transition: 0.2s;

  &:hover {
    background: #116574;
    transform: translateY(-2px);
  }
`;

const SecondaryButton = styled.button`
  border: 1px solid #DDE5E8;
  background: white;
  color: #344B59;
  padding: 11px 15px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    background: #F2F8F9;
    border-color: #167D8D;
  }
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 17px;
  margin-bottom: 25px;

  @media (max-width: 1000px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 480px) {
    gap: 10px;
  }
`;

const StatCard = styled.div`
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

const StatTop = styled.div`
  display: flex;
  justify-content: space-between;
`;

const StatIcon = styled.div`
  width: 42px;
  height: 42px;
  border-radius: 10px;
  display: grid;
  place-items: center;
  color: ${({ $color }) => $color};
  background: ${({ $background }) => $background};
`;

const StatValue = styled.h2`
  margin: 15px 0 3px;
  font-size: 27px;
  color: #071B2B;
  font-weight: 750;
`;

const StatTitle = styled.div`
  color: #344B59;
  font-size: 12px;
  font-weight: 700;
`;

const StatDescription = styled.div`
  color: #91A0A8;
  font-size: 10px;
  margin-top: 6px;
`;

const DirectoryPanel = styled.section`
  background: white;
  border: 1px solid #E5EAED;
  border-radius: 13px;
  padding: 23px;
  margin-bottom: 24px;

  @media (max-width: 600px) {
    padding: 15px 11px;
  }
`;

const PanelHeader = styled.div`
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

const PanelTitle = styled.h3`
  margin: 0 0 7px;
  font-size: 16px;
  color: #243746;
`;

const PanelSubtitle = styled.p`
  margin: 0;
  color: #84939B;
  font-size: 11px;
`;

const TotalBadge = styled.span`
  background: #E3F3F4;
  color: #167D8D;
  padding: 8px 12px;
  border-radius: 7px;
  font-size: 11px;
  font-weight: 700;
`;

const Toolbar = styled.div`
  display: flex;
  gap: 10px;
  margin-bottom: 16px;
  align-items: center;

  @media (max-width: 650px) {
    flex-wrap: wrap;
  }
`;

const SearchWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 13px;
  height: 43px;
  border: 1px solid #DFE7EA;
  border-radius: 8px;
  color: #82939B;
  flex: 1;
  min-width: 180px;

  &:focus-within {
    border-color: #167D8D;
  }
`;

const SearchInput = styled.input`
  width: 100%;
  border: none;
  outline: none;
  color: #243746;
  background: transparent;
  font-size: 12px;

  &::placeholder {
    color: #A0ADB3;
  }
`;

const FilterButton = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  height: 43px;
  padding: 0 13px;
  border-radius: 8px;
  border: 1px solid ${({ $active }) => $active ? "#167D8D" : "#DFE7EA"};
  background: ${({ $active }) => $active ? "#E3F3F4" : "white"};
  color: #344B59;
  cursor: pointer;
  font-size: 12px;
`;

const FilterCount = styled.span`
  background: #167D8D;
  color: white;
  padding: 2px 6px;
  border-radius: 10px;
  font-size: 10px;
`;

const ClearButton = styled.button`
  border: none;
  background: transparent;
  color: #167D8D;
  font-size: 11px;
  font-weight: 650;
  cursor: pointer;
`;

const FilterPanel = styled.div`
  display: flex;
  gap: 20px;
  padding: 17px;
  background: #F7FAFB;
  border: 1px solid #E8EFF1;
  border-radius: 9px;
  margin-bottom: 17px;

  @media (max-width: 550px) {
    flex-direction: column;
  }
`;

const FilterGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 7px;
  flex: 1;
`;

const FilterLabel = styled.label`
  font-size: 11px;
  color: #536771;
  font-weight: 650;
`;

const FilterSelect = styled.select`
  height: 39px;
  padding: 0 11px;
  border: 1px solid #DCE5E8;
  border-radius: 7px;
  background: white;
  color: #344B59;
  outline: none;
  font-size: 12px;
`;

const TableWrapper = styled.div`
  width: 100%;
  overflow-x: auto;
`;

const VendorTable = styled.table`
  width: 100%;
  min-width: 1080px;
  border-collapse: collapse;

  th {
    padding: 14px 12px;
    background: #F6F9FA;
    text-align: left;
    color: #82929A;
    font-size: 9px;
    letter-spacing: 0.5px;
    font-weight: 750;
    white-space: nowrap;
  }

  td {
    padding: 15px 12px;
    border-bottom: 1px solid #EDF1F2;
    color: #52636D;
    font-size: 11px;
    vertical-align: middle;
  }

  tbody tr {
    transition: background 0.2s;
  }

  tbody tr:hover {
    background: #FAFCFC;
  }

  tbody tr:last-child td {
    border-bottom: none;
  }
`;

const VendorCell = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

const VendorAvatar = styled.div`
  width: 37px;
  height: 37px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  border-radius: 10px;
  background: #E3F3F4;
  color: #167D8D;
  font-weight: 750;
  font-size: 14px;
`;

const VendorInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;
  max-width: 180px;
`;

const VendorName = styled.strong`
  color: #243746;
  font-size: 11px;
  overflow-wrap: anywhere;
`;

const VendorId = styled.span`
  font-size: 9px;
  color: #98A5AC;
  overflow-wrap: anywhere;
`;

const CategoryBadge = styled.span`
  display: inline-block;
  background: #EFF5F7;
  color: #536D79;
  border-radius: 5px;
  padding: 6px 8px;
  font-size: 10px;
  white-space: nowrap;
`;

const ContactInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 7px;
`;

const ContactLine = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  color: #71838D;
  font-size: 10px;
`;

const LocationText = styled.div`
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 10px;
  color: #667983;
`;

const ContractCount = styled.button`
  display: flex;
  align-items: center;
  gap: 6px;
  border: none;
  background: transparent;
  color: #167D8D;
  font-weight: 700;
  cursor: pointer;
  font-size: 12px;
`;

const StatusBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 9px;
  border-radius: 20px;
  font-size: 9px;
  font-weight: 700;
  white-space: nowrap;

  background: ${({ $status }) => {
    const s = $status.toLowerCase();
    if (s === "active" || s === "approved") return "#E6F5EC";
    if (s === "pending") return "#FFF4DF";
    if (s === "inactive" || s === "rejected") return "#FCECEC";
    return "#EFF2F4";
  }};

  color: ${({ $status }) => {
    const s = $status.toLowerCase();
    if (s === "active" || s === "approved") return "#26845D";
    if (s === "pending") return "#B47C25";
    if (s === "inactive" || s === "rejected") return "#C25A5A";
    return "#697A84";
  }};
`;

const StatusDot = styled.span`
  width: 6px;
  height: 6px;
  border-radius: 50%;

  background: ${({ $status }) => {
    const s = $status.toLowerCase();
    if (s === "active" || s === "approved") return "#26845D";
    if (s === "pending") return "#C28A32";
    if (s === "inactive" || s === "rejected") return "#C25A5A";
    return "#697A84";
  }};
`;

const ActionGroup = styled.div`
  display: flex;
  gap: 5px;
`;

const ActionButton = styled.button`
  width: 31px;
  height: 31px;
  border-radius: 7px;
  border: 1px solid #E4EAED;
  color: #617681;
  background: white;
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: 0.2s;

  &:hover {
    background: #E3F3F4;
    color: #167D8D;
    border-color: #B9E4E8;
  }
`;

const EmptyState = styled.div`
  padding: 55px 15px;
  display: flex;
  align-items: center;
  flex-direction: column;
  text-align: center;
  gap: 12px;
`;

const EmptyIcon = styled.div`
  color: #167D8D;
  background: #E3F3F4;
  border-radius: 50%;
  width: 65px;
  height: 65px;
  display: grid;
  place-items: center;
`;

const EmptyTitle = styled.h3`
  font-size: 16px;
  color: #243746;
  margin: 0;
`;

const EmptyText = styled.p`
  color: #85939B;
  font-size: 11px;
  line-height: 1.7;
  max-width: 380px;
  margin: 0 0 8px;
`;

const Pagination = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-top: 20px;
  flex-wrap: wrap;
`;

const PaginationInfo = styled.span`
  font-size: 10px;
  color: #85939B;
`;

const PaginationActions = styled.div`
  display: flex;
  gap: 5px;
`;

const PageButton = styled.button`
  width: 32px;
  height: 32px;
  border-radius: 6px;
  border: 1px solid #E2E8EA;
  background: ${({ $active }) => $active ? "#167D8D" : "white"};
  color: ${({ $active }) => $active ? "white" : "#52636D"};
  display: grid;
  place-items: center;
  cursor: pointer;
  font-size: 11px;

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`;

const QuickActionsPanel = styled.section`
  background: white;
  border: 1px solid #E5EAED;
  border-radius: 12px;
  padding: 22px;
  margin-bottom: 22px;
`;

const QuickHeading = styled.h3`
  font-size: 15px;
  color: #243746;
  margin: 0 0 17px;
`;

const QuickGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 13px;

  @media (max-width: 650px) {
    grid-template-columns: 1fr;
  }
`;

const QuickCard = styled.button`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 15px;
  border: 1px solid #E6ECEF;
  border-radius: 9px;
  background: white;
  text-align: left;
  cursor: pointer;
  color: #82919A;
  transition: 0.2s;

  &:hover {
    background: #F7FAFB;
    border-color: #B9DDE1;
    transform: translateY(-2px);
  }

  > div:nth-child(2) {
    flex: 1;
  }
`;

const QuickIcon = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 9px;
  background: ${({ $color }) => `${$color}15`};
  color: ${({ $color }) => $color};
  display: grid;
  place-items: center;
  flex-shrink: 0;
`;

const QuickTitle = styled.strong`
  display: block;
  color: #344B59;
  font-size: 11px;
  margin-bottom: 5px;
`;

const QuickDescription = styled.span`
  color: #89969D;
  font-size: 10px;
`;

const Footer = styled.footer`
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
