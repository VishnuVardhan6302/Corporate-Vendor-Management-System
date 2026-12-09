
import React, { useEffect, useMemo, useState } from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";

import {
  Building2,
  Users,
  UserPlus,
  FileText,
  FolderOpen,
  CheckCircle2,
  Clock,
  AlertTriangle,
  CalendarDays,
  ChevronRight,
  Plus,
  Search,
  ArrowUpRight,
  TrendingUp,
} from "lucide-react";

import AppLayout, { PageHeading, StatsRow } from "../AppLayout";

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

  // Load dashboard data and refresh when another page updates storage.
  useEffect(() => {
    const loadData = () => {
      setVendors(readStorage("vendors"));
      setContracts(readStorage("contracts"));
    };

    loadData();

    window.addEventListener("storage", loadData);
    window.addEventListener("focus", loadData);
    window.addEventListener("vendorsUpdated", loadData);
    window.addEventListener("contractsUpdated", loadData);

    return () => {
      window.removeEventListener("storage", loadData);
      window.removeEventListener("focus", loadData);
      window.removeEventListener("vendorsUpdated", loadData);
      window.removeEventListener("contractsUpdated", loadData);
    };
  }, []);

  // -------------------- VENDOR SEARCH --------------------

  const filteredVendors = useMemo(() => {
    const search = searchTerm.trim().toLowerCase();

    if (!search) return vendors;

    return vendors.filter((vendor) => {
      return (
        (vendor.companyName || vendor.name || "")
          .toLowerCase()
          .includes(search) ||
        (vendor.category || "").toLowerCase().includes(search) ||
        (vendor.email || "").toLowerCase().includes(search)
      );
    });
  }, [vendors, searchTerm]);

  // -------------------- VENDOR COUNTS --------------------

  const activeVendors = vendors.filter(
    (vendor) => vendor.status?.toLowerCase() === "active"
  ).length;

  const pendingVendors = vendors.filter(
    (vendor) => vendor.status?.toLowerCase() === "pending"
  ).length;

  const approvedVendors = vendors.filter(
    (vendor) => vendor.status?.toLowerCase() === "approved"
  ).length;

  const otherVendors = Math.max(
    vendors.length -
      activeVendors -
      pendingVendors -
      approvedVendors,
    0
  );

  // -------------------- CONTRACT EXPIRY --------------------

  const expiringContracts = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return contracts.filter((contract) => {
      const expiryDate =
        contract.endDate ||
        contract.expiryDate ||
        contract.expirationDate;

      if (!expiryDate) return false;

      const endDate = new Date(expiryDate);

      if (Number.isNaN(endDate.getTime())) return false;

      endDate.setHours(0, 0, 0, 0);

      const daysRemaining = Math.ceil(
        (endDate - today) / (1000 * 60 * 60 * 24)
      );

      return daysRemaining >= 0 && daysRemaining <= 30;
    });
  }, [contracts]);

  // -------------------- STATISTICS --------------------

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

  // -------------------- RECENT VENDORS --------------------

  const recentVendors = useMemo(() => {
    return [...filteredVendors]
      .sort(
        (a, b) =>
          new Date(b.createdAt || 0) -
          new Date(a.createdAt || 0)
      )
      .slice(0, 6);
  }, [filteredVendors]);

  const getVendorName = (vendor) =>
    vendor.companyName || vendor.name || "Unnamed Vendor";

  const getVendorProfilePath = (vendor) => {
    const identifier = vendor.id || vendor.email;

    if (!identifier) return "/vendor-profile";

    return `/vendor-profile/${encodeURIComponent(identifier)}`;
  };

  return (
    <AppLayout
      title="Business Dashboard"
      breadcrumbs={["Dashboard"]}
    >
      <DashboardBody>
        {/* WELCOME SECTION */}

        <PageHeading
          eyebrow="OVERVIEW"
          title={`Welcome back, ${userName.split(" ")[0]}!`}
          description="Here's what's happening with your vendor management activities."
          actions={
            <WelcomeActions>
              <CompanyText>{companyName}</CompanyText>

              <SecondaryButton
                type="button"
                onClick={() => navigate("/vendors")}
              >
                <Users size={17} />
                View Vendors
              </SecondaryButton>

              <PrimaryButton
                type="button"
                onClick={() => navigate("/vendor-registration")}
              >
                <Plus size={18} />
                Add New Vendor
              </PrimaryButton>
            </WelcomeActions>
          }
        />

        {/* STAT CARDS */}

        <StatsRow stats={stats} />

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

              <TextButton
                type="button"
                onClick={() => navigate("/vendors")}
              >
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
                  <LegendDot $color={COLORS.pale} />
                  <LegendText>Other</LegendText>
                  <LegendValue>{otherVendors}</LegendValue>
                </LegendItem>
              </OverviewLegend>
            </OverviewContent>
          </Panel>

          {/* CONTRACT SUMMARY */}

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
                  <ExpiryNumber>
                    {expiringContracts.length}
                  </ExpiryNumber>

                  <ExpiryText>
                    Expiring within 30 days
                  </ExpiryText>
                </div>
              </ExpiryAlert>

              <TextButton
                type="button"
                onClick={() => navigate("/contracts")}
              >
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
                {recentVendors.length > 0 ? (
                  recentVendors.map((vendor, index) => (
                    <tr key={vendor.id || vendor.email || index}>
                      <td>
                        <VendorNameCell>
                          <VendorAvatar>
                            {getVendorName(vendor)
                              .charAt(0)
                              .toUpperCase()}
                          </VendorAvatar>

                          <strong>{getVendorName(vendor)}</strong>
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
                          type="button"
                          onClick={() =>
                            navigate(getVendorProfilePath(vendor))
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

                        <strong>
                          {searchTerm
                            ? "No matching vendors found"
                            : "No vendors found"}
                        </strong>

                        <span>
                          {searchTerm
                            ? "Try searching with another vendor name or category."
                            : "Register a vendor to see its details here."}
                        </span>

                        {!searchTerm && (
                          <PrimaryButton
                            type="button"
                            onClick={() =>
                              navigate("/vendor-registration")
                            }
                          >
                            <Plus size={16} />
                            Register Vendor
                          </PrimaryButton>
                        )}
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
          {/* QUICK ACTIONS */}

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
              <QuickAction
                type="button"
                onClick={() => navigate("/vendor-registration")}
              >
                <QuickIcon $color="#167D8D">
                  <UserPlus size={20} />
                </QuickIcon>

                <QuickActionText>
                  <strong>Register Vendor</strong>
                  <span>Add a new vendor</span>
                </QuickActionText>

                <ChevronRight size={17} />
              </QuickAction>

              <QuickAction
                type="button"
                onClick={() => navigate("/contracts")}
              >
                <QuickIcon $color="#6377B8">
                  <FileText size={20} />
                </QuickIcon>

                <QuickActionText>
                  <strong>Manage Contracts</strong>
                  <span>Review agreements</span>
                </QuickActionText>

                <ChevronRight size={17} />
              </QuickAction>

              <QuickAction
                type="button"
                onClick={() => navigate("/analytics")}
              >
                <QuickIcon $color="#26845D">
                  <TrendingUp size={20} />
                </QuickIcon>

                <QuickActionText>
                  <strong>Performance Analytics</strong>
                  <span>Review vendor performance</span>
                </QuickActionText>

                <ChevronRight size={17} />
              </QuickAction>

              <QuickAction
                type="button"
                onClick={() => navigate("/documents")}
              >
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

          {/* UPCOMING CONTRACT EXPIRY */}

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

            <TextButton
              type="button"
              onClick={() => navigate("/contracts")}
            >
              View All Contracts <ChevronRight size={16} />
            </TextButton>
          </Panel>
        </BottomGrid>
      </DashboardBody>
    </AppLayout>
  );
};

export default VendorDashboard;

// =====================================================
// DASHBOARD-SPECIFIC STYLED COMPONENTS
// Shared sidebar, header, and footer are in AppLayout.
// =====================================================

const DashboardBody = styled.div`
  width: 100%;
  max-width: 1600px;
  margin: 0 auto;
  padding: 8px 0 20px;

  > section:first-child {
    margin-bottom: 23px;
  }

  @media (max-width: 700px) {
    padding: 5px 0 15px;
  }
`;

const WelcomeActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: 10px;

  @media (max-width: 750px) {
    justify-content: flex-start;
  }
`;

const CompanyText = styled.span`
  width: 100%;
  color: ${COLORS.muted};
  font-size: 11px;
  text-align: right;

  @media (max-width: 750px) {
    text-align: left;
  }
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
  border: 1px solid ${COLORS.border};
  border-radius: 8px;
  color: ${COLORS.navy};
  background: white;
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.2s ease;

  &:hover {
    border-color: ${COLORS.teal};
    color: ${COLORS.teal};
    background: #F6FBFB;
  }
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

const PanelHeading = styled.div`
  min-width: 0;
`;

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

  &:hover {
    color: ${COLORS.navy};
  }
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
