
import React, { useEffect, useMemo, useState } from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";

import {
  Building2,
  UserPlus,
  FileText,
  BarChart3,
  FolderOpen,
  Search,
  Plus,
  Eye,
  Pencil,
  X,
  MapPin,
  Mail,
  Phone,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  AlertCircle,
  Download,
  SlidersHorizontal,
} from "lucide-react";

import AppLayout, { PageHeading, StatsRow } from "../AppLayout";

// ==================================================
// HELPERS
// ==================================================

const readStorage = (key) => {
  try {
    const data = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
};

const getVendorName = (vendor) =>
  vendor.companyName || vendor.name || "Unnamed Vendor";

const getVendorStatus = (vendor) =>
  vendor.status || "Pending";

const getVendorId = (vendor) =>
  vendor.id || vendor.email || "unknown";

const normalize = (value) =>
  String(value ?? "").toLowerCase().trim();

// ==================================================
// COMPONENT
// ==================================================

const VendorDirectory = () => {
  const navigate = useNavigate();

  // ---------------- STATE ----------------

  const [vendors, setVendors] = useState([]);
  const [contracts, setContracts] = useState([]);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");

  const [showFilters, setShowFilters] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  // Edit modal state
  const [editingVendor, setEditingVendor] = useState(null);

  const [editForm, setEditForm] = useState({
    companyName: "",
    contactPerson: "",
    email: "",
    phone: "",
    category: "",
    city: "",
    state: "",
    status: "Pending",
  });

  const itemsPerPage = 6;

  // ---------------- LOAD DATA ----------------

  const loadData = () => {
    setVendors(readStorage("vendors"));
    setContracts(readStorage("contracts"));
  };

  useEffect(() => {
    loadData();

    const handleFocus = () => loadData();

    const handleStorage = (event) => {
      if (!event || ["vendors", "contracts"].includes(event.key)) {
        loadData();
      }
    };

    window.addEventListener("focus", handleFocus);
    window.addEventListener("storage", handleStorage);
    window.addEventListener("vendorsUpdated", handleFocus);
    window.addEventListener("contractsUpdated", handleFocus);

    return () => {
      window.removeEventListener("focus", handleFocus);
      window.removeEventListener("storage", handleStorage);
      window.removeEventListener("vendorsUpdated", handleFocus);
      window.removeEventListener("contractsUpdated", handleFocus);
    };
  }, []);

  // ---------------- CATEGORY OPTIONS ----------------

  const categories = useMemo(() => {
    return [
      ...new Set(
        vendors
          .map((vendor) => vendor.category)
          .filter(Boolean)
      ),
    ].sort((a, b) => a.localeCompare(b));
  }, [vendors]);

  // ---------------- STATISTICS ----------------

  const activeVendors = vendors.filter(
    (vendor) =>
      normalize(getVendorStatus(vendor)) === "active"
  ).length;

  const pendingVendors = vendors.filter(
    (vendor) =>
      normalize(getVendorStatus(vendor)) === "pending"
  ).length;

  const inactiveVendors = vendors.filter(
    (vendor) =>
      normalize(getVendorStatus(vendor)) === "inactive"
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

  // ---------------- FILTERING ----------------

  const filteredVendors = useMemo(() => {
    return vendors.filter((vendor) => {
      const search = normalize(searchTerm);

      const matchesSearch =
        normalize(getVendorName(vendor)).includes(search) ||
        normalize(vendor.contactPerson).includes(search) ||
        normalize(vendor.email).includes(search) ||
        normalize(vendor.category).includes(search) ||
        normalize(vendor.city).includes(search) ||
        normalize(vendor.state).includes(search) ||
        normalize(getVendorId(vendor)).includes(search);

      const matchesStatus =
        statusFilter === "All" ||
        normalize(getVendorStatus(vendor)) ===
          normalize(statusFilter);

      const matchesCategory =
        categoryFilter === "All" ||
        vendor.category === categoryFilter;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesCategory
      );
    });
  }, [
    vendors,
    searchTerm,
    statusFilter,
    categoryFilter,
  ]);

  // ---------------- PAGINATION ----------------

  const totalPages = Math.ceil(
    filteredVendors.length / itemsPerPage
  );

  const currentVendors = filteredVendors.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, statusFilter, categoryFilter]);

  // ---------------- NAVIGATION ----------------

  const viewProfile = (vendor) => {
    navigate(
      `/vendor-profile/${encodeURIComponent(getVendorId(vendor))}`,
      { state: { vendor } }
    );
  };

  const navigateTo = (path) => {
    navigate(path);
  };

  // ---------------- CONTRACT COUNT ----------------

  const getContractCount = (vendor) => {
    return contracts.filter((contract) => {
      const contractVendorId =
        contract.vendorId ||
        contract.vendor?.id;

      const contractVendorEmail =
        contract.vendorEmail ||
        contract.email ||
        contract.vendor?.email;

      const matchesId =
        contractVendorId &&
        String(contractVendorId) === String(getVendorId(vendor));

      const matchesEmail =
        contractVendorEmail &&
        normalize(contractVendorEmail) ===
          normalize(vendor.email);

      return matchesId || matchesEmail;
    }).length;
  };

  // ---------------- CSV EXPORT ----------------

  const exportVendors = () => {
    if (!filteredVendors.length) {
      alert("No vendors available to export.");
      return;
    }

    const headers = [
      "Vendor ID",
      "Company Name",
      "Contact Person",
      "Email",
      "Phone",
      "Category",
      "City",
      "State",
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
      vendor.state || "",
      getVendorStatus(vendor),
    ]);

    const escapeCSV = (value) =>
      `"${String(value ?? "").replace(/"/g, '""')}"`;

    const csv = [headers, ...rows]
      .map((row) => row.map(escapeCSV).join(","))
      .join("\n");

    const blob = new Blob(
      ["\uFEFF" + csv],
      { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "vendors-directory.csv";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  // ---------------- CLEAR FILTERS ----------------

  const clearFilters = () => {
    setSearchTerm("");
    setStatusFilter("All");
    setCategoryFilter("All");
    setShowFilters(false);
  };

  // ==================================================
  // EDIT VENDOR FUNCTIONS
  // ==================================================

  const handleEditVendor = (vendor) => {
    setEditingVendor(vendor);

    setEditForm({
      companyName: vendor.companyName || vendor.name || "",
      contactPerson: vendor.contactPerson || "",
      email: vendor.email || "",
      phone: vendor.phone || "",
      category: vendor.category || "",
      city: vendor.city || "",
      state: vendor.state || "",
      status: vendor.status || "Pending",
    });
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;

    setEditForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSaveVendor = (e) => {
    e.preventDefault();

    if (!editForm.companyName.trim()) {
      alert("Company name is required.");
      return;
    }

    if (!editForm.email.trim()) {
      alert("Email address is required.");
      return;
    }

    try {
      const existingVendors = readStorage("vendors");

      const originalId = getVendorId(editingVendor);

      // Prevent duplicate email addresses on another vendor.
      const duplicateEmail = existingVendors.some((vendor) => {
        const sameVendor =
          String(getVendorId(vendor)) === String(originalId);

        return (
          !sameVendor &&
          normalize(vendor.email) === normalize(editForm.email)
        );
      });

      if (duplicateEmail) {
        alert("Another vendor is already registered with this email.");
        return;
      }

      const updatedVendors = existingVendors.map((vendor) => {
        const isCurrentVendor =
          String(getVendorId(vendor)) === String(originalId);

        if (!isCurrentVendor) {
          return vendor;
        }

        return {
          ...vendor,
          ...editForm,
          name: editForm.companyName,
        };
      });

      localStorage.setItem(
        "vendors",
        JSON.stringify(updatedVendors)
      );

      setVendors(updatedVendors);
      setEditingVendor(null);

      window.dispatchEvent(new Event("vendorsUpdated"));

      alert("Vendor details updated successfully!");
    } catch (error) {
      console.error("Error updating vendor:", error);
      alert("Unable to update vendor details. Please try again.");
    }
  };

  const closeEditModal = () => {
    setEditingVendor(null);
  };

  // ==================================================
  // RENDER
  // ==================================================

  return (
    <AppLayout
      title="Vendor Directory"
      breadcrumbs={["Vendor Management", "Directory"]}
    >
      <DirectoryContent>

        {/* PAGE HEADING */}

        <PageHeading
          eyebrow="VENDOR MANAGEMENT"
          title="Vendor Directory"
          description="Manage, search, and monitor all your registered business partners from one centralized directory."
          actions={
            <>
              <SecondaryButton onClick={exportVendors}>
                <Download size={17} />
                Export Vendors
              </SecondaryButton>

              <PrimaryButton
                onClick={() =>
                  navigateTo("/vendor-registration")
                }
              >
                <Plus size={18} />
                Add New Vendor
              </PrimaryButton>
            </>
          }
        />

        {/* STATISTICS */}

        <StatsRow stats={stats} />

        {/* DIRECTORY PANEL */}

        <DirectoryPanel>

          <PanelHeader>
            <div>
              <PanelTitle>
                All Registered Vendors
              </PanelTitle>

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
                onChange={(e) =>
                  setSearchTerm(e.target.value)
                }
              />
            </SearchWrapper>

            <FilterButton
              $active={showFilters}
              onClick={() =>
                setShowFilters((prev) => !prev)
              }
            >
              <SlidersHorizontal size={17} />
              Filters

              <FilterCount>
                {(statusFilter !== "All" ? 1 : 0) +
                  (categoryFilter !== "All" ? 1 : 0)}
              </FilterCount>
            </FilterButton>

            <ClearButton onClick={clearFilters}>
              Clear All
            </ClearButton>

          </Toolbar>

          {/* FILTER PANEL */}

          {showFilters && (
            <FilterPanel>

              <FilterGroup>
                <FilterLabel>
                  Vendor Status
                </FilterLabel>

                <FilterSelect
                  value={statusFilter}
                  onChange={(e) =>
                    setStatusFilter(e.target.value)
                  }
                >
                  <option value="All">All Statuses</option>
                  <option value="Active">Active</option>
                  <option value="Pending">Pending</option>
                  <option value="Approved">Approved</option>
                  <option value="Inactive">Inactive</option>
                  <option value="Rejected">Rejected</option>
                </FilterSelect>
              </FilterGroup>

              <FilterGroup>
                <FilterLabel>
                  Business Category
                </FilterLabel>

                <FilterSelect
                  value={categoryFilter}
                  onChange={(e) =>
                    setCategoryFilter(e.target.value)
                  }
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

          {/* VENDOR TABLE */}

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

                      {/* VENDOR DETAILS */}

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

                      {/* CATEGORY */}

                      <td>
                        <CategoryBadge>
                          {vendor.category || "Not specified"}
                        </CategoryBadge>
                      </td>

                      {/* CONTACT INFORMATION */}

                      <td>
                        <ContactInfo>
                          <ContactLine>
                            <Mail size={14} />
                            <span>
                              {vendor.email || "Not available"}
                            </span>
                          </ContactLine>

                          <ContactLine>
                            <Phone size={14} />
                            <span>
                              {vendor.phone || "Not available"}
                            </span>
                          </ContactLine>
                        </ContactInfo>
                      </td>

                      {/* LOCATION */}

                      <td>
                        <LocationText>
                          <MapPin size={15} />

                          <span>
                            {[
                              vendor.city,
                              vendor.state,
                            ]
                              .filter(Boolean)
                              .join(", ") || "Not specified"}
                          </span>
                        </LocationText>
                      </td>

                      {/* CONTRACTS */}

                      <td>
                        <ContractCount
                          onClick={() =>
                            navigate(
                              `/contracts?vendorId=${encodeURIComponent(
                                getVendorId(vendor)
                              )}`
                            )
                          }
                          title="View Vendor Contracts"
                        >
                          <FileText size={15} />
                          {getContractCount(vendor)}
                        </ContractCount>
                      </td>

                      {/* STATUS */}

                      <td>
                        <StatusBadge
                          $status={getVendorStatus(vendor)}
                        >
                          <StatusDot
                            $status={getVendorStatus(vendor)}
                          />

                          {getVendorStatus(vendor)}
                        </StatusBadge>
                      </td>

                      {/* ACTIONS */}

                      <td>
                        <ActionGroup>

                          <ActionButton
                            type="button"
                            title="View Vendor Profile"
                            onClick={() => viewProfile(vendor)}
                          >
                            <Eye size={17} />
                          </ActionButton>

                          <ActionButton
                            type="button"
                            title="Edit Vendor Details"
                            onClick={() => handleEditVendor(vendor)}
                          >
                            <Pencil size={17} />
                          </ActionButton>

                          <ActionButton
                            type="button"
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
                            type="button"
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

                  /* EMPTY STATE */

                  <tr>
                    <td colSpan="7">
                      <EmptyState>

                        <EmptyIcon>
                          <Building2 size={32} />
                        </EmptyIcon>

                        <EmptyTitle>
                          No Vendors Found
                        </EmptyTitle>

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
                {(currentPage - 1) * itemsPerPage + 1}
                {" "}to{" "}
                {Math.min(
                  currentPage * itemsPerPage,
                  filteredVendors.length
                )}
                {" "}of {filteredVendors.length} vendors
              </PaginationInfo>

              <PaginationActions>

                <PageButton
                  type="button"
                  disabled={currentPage === 1}
                  onClick={() =>
                    setCurrentPage((prev) =>
                      Math.max(prev - 1, 1)
                    )
                  }
                >
                  <ChevronLeft size={17} />
                </PageButton>

                {Array.from(
                  { length: totalPages },
                  (_, index) => index + 1
                ).map((page) => (
                  <PageButton
                    type="button"
                    key={page}
                    $active={currentPage === page}
                    onClick={() => setCurrentPage(page)}
                  >
                    {page}
                  </PageButton>
                ))}

                <PageButton
                  type="button"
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

          <QuickHeading>
            Vendor Management Shortcuts
          </QuickHeading>

          <QuickGrid>

            <QuickCard
              onClick={() =>
                navigateTo("/vendor-registration")
              }
            >
              <QuickIcon $color="#167D8D">
                <UserPlus size={21} />
              </QuickIcon>

              <QuickText>
                <QuickTitle>
                  Register Vendor
                </QuickTitle>

                <QuickDescription>
                  Add a new business partner
                </QuickDescription>
              </QuickText>

              <ArrowUpRight size={18} />
            </QuickCard>

            <QuickCard
              onClick={() => navigateTo("/contracts")}
            >
              <QuickIcon $color="#6377B8">
                <FileText size={21} />
              </QuickIcon>

              <QuickText>
                <QuickTitle>
                  Manage Contracts
                </QuickTitle>

                <QuickDescription>
                  Review vendor agreements
                </QuickDescription>
              </QuickText>

              <ArrowUpRight size={18} />
            </QuickCard>

            <QuickCard
              onClick={() => navigateTo("/analytics")}
            >
              <QuickIcon $color="#26845D">
                <BarChart3 size={21} />
              </QuickIcon>

              <QuickText>
                <QuickTitle>
                  Performance Analytics
                </QuickTitle>

                <QuickDescription>
                  Monitor vendor performance
                </QuickDescription>
              </QuickText>

              <ArrowUpRight size={18} />
            </QuickCard>

            <QuickCard
              onClick={() => navigateTo("/documents")}
            >
              <QuickIcon $color="#C28A32">
                <FolderOpen size={21} />
              </QuickIcon>

              <QuickText>
                <QuickTitle>
                  Vendor Documents
                </QuickTitle>

                <QuickDescription>
                  Access business documents
                </QuickDescription>
              </QuickText>

              <ArrowUpRight size={18} />
            </QuickCard>

          </QuickGrid>
        </QuickActionsPanel>

        {/* ==================================================
            EDIT VENDOR MODAL
        ================================================== */}

        {editingVendor && (
          <ModalOverlay onClick={closeEditModal}>
            <EditModal onClick={(e) => e.stopPropagation()}>

              <ModalHeader>
                <div>
                  <ModalTitle>
                    Edit Vendor Details
                  </ModalTitle>

                  <ModalDescription>
                    Update the information for this registered vendor.
                  </ModalDescription>
                </div>

                <CloseButton
                  type="button"
                  onClick={closeEditModal}
                  aria-label="Close edit form"
                >
                  <X size={20} />
                </CloseButton>
              </ModalHeader>

              <EditForm onSubmit={handleSaveVendor}>

                <FormGrid>

                  <FormGroup>
                    <FormLabel>Company Name *</FormLabel>

                    <FormInput
                      name="companyName"
                      value={editForm.companyName}
                      onChange={handleEditChange}
                      placeholder="Enter company name"
                      required
                    />
                  </FormGroup>

                  <FormGroup>
                    <FormLabel>Contact Person</FormLabel>

                    <FormInput
                      name="contactPerson"
                      value={editForm.contactPerson}
                      onChange={handleEditChange}
                      placeholder="Enter contact person"
                    />
                  </FormGroup>

                  <FormGroup>
                    <FormLabel>Email Address *</FormLabel>

                    <FormInput
                      type="email"
                      name="email"
                      value={editForm.email}
                      onChange={handleEditChange}
                      placeholder="Enter email address"
                      required
                    />
                  </FormGroup>

                  <FormGroup>
                    <FormLabel>Phone Number</FormLabel>

                    <FormInput
                      type="tel"
                      name="phone"
                      value={editForm.phone}
                      onChange={handleEditChange}
                      placeholder="Enter phone number"
                    />
                  </FormGroup>

                  <FormGroup>
                    <FormLabel>Business Category</FormLabel>

                    <FormInput
                      name="category"
                      value={editForm.category}
                      onChange={handleEditChange}
                      placeholder="Enter business category"
                    />
                  </FormGroup>

                  <FormGroup>
                    <FormLabel>City</FormLabel>

                    <FormInput
                      name="city"
                      value={editForm.city}
                      onChange={handleEditChange}
                      placeholder="Enter city"
                    />
                  </FormGroup>

                  <FormGroup>
                    <FormLabel>State</FormLabel>

                    <FormInput
                      name="state"
                      value={editForm.state}
                      onChange={handleEditChange}
                      placeholder="Enter state"
                    />
                  </FormGroup>

                  <FormGroup>
                    <FormLabel>Vendor Status</FormLabel>

                    <FormSelect
                      name="status"
                      value={editForm.status}
                      onChange={handleEditChange}
                    >
                      <option value="Active">Active</option>
                      <option value="Pending">Pending</option>
                      <option value="Approved">Approved</option>
                      <option value="Inactive">Inactive</option>
                      <option value="Rejected">Rejected</option>
                    </FormSelect>
                  </FormGroup>

                </FormGrid>

                <ModalActions>

                  <CancelButton
                    type="button"
                    onClick={closeEditModal}
                  >
                    Cancel
                  </CancelButton>

                  <SaveButton type="submit">
                    <CheckCircle2 size={17} />
                    Save Changes
                  </SaveButton>

                </ModalActions>

              </EditForm>
            </EditModal>
          </ModalOverlay>
        )}

      </DirectoryContent>
    </AppLayout>
  );
};

export default VendorDirectory;

// ==================================================
// PAGE-SPECIFIC STYLED COMPONENTS
// ==================================================

const DirectoryContent = styled.div`
  width: 100%;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 23px;

  > * {
    min-width: 0;
  }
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
  white-space: nowrap;

  &:hover {
    background: #116574;
    transform: translateY(-2px);
  }

  &:focus-visible {
    outline: 3px solid #B9E4E8;
    outline-offset: 2px;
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
  white-space: nowrap;
  transition: 0.2s;

  &:hover {
    background: #F2F8F9;
    border-color: #167D8D;
  }
`;

const DirectoryPanel = styled.section`
  width: 100%;
  min-width: 0;
  background: white;
  border: 1px solid #E5EAED;
  border-radius: 13px;
  padding: 23px;
  box-sizing: border-box;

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
  line-height: 1.6;
`;

const TotalBadge = styled.span`
  background: #E3F3F4;
  color: #167D8D;
  padding: 8px 12px;
  border-radius: 7px;
  font-size: 11px;
  font-weight: 700;
  white-space: nowrap;
`;

const Toolbar = styled.div`
  display: flex;
  gap: 10px;
  margin-bottom: 16px;
  align-items: center;
  width: 100%;
  min-width: 0;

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
  box-sizing: border-box;

  &:focus-within {
    border-color: #167D8D;
  }
`;

const SearchInput = styled.input`
  width: 100%;
  min-width: 0;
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
  border: 1px solid ${({ $active }) =>
    $active ? "#167D8D" : "#DFE7EA"};
  background: ${({ $active }) =>
    $active ? "#E3F3F4" : "white"};
  color: #344B59;
  cursor: pointer;
  font-size: 12px;
  white-space: nowrap;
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
  white-space: nowrap;

  &:hover {
    text-decoration: underline;
  }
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
  min-width: 0;
`;

const FilterLabel = styled.label`
  font-size: 11px;
  color: #536771;
  font-weight: 650;
`;

const FilterSelect = styled.select`
  width: 100%;
  height: 39px;
  padding: 0 11px;
  border: 1px solid #DCE5E8;
  border-radius: 7px;
  background: white;
  color: #344B59;
  outline: none;
  font-size: 12px;

  &:focus {
    border-color: #167D8D;
  }
`;

const TableWrapper = styled.div`
  width: 100%;
  max-width: 100%;
  overflow-x: auto;
  overflow-y: hidden;
  -webkit-overflow-scrolling: touch;
  border-radius: 7px;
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
  min-width: 170px;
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
  min-width: 0;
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
  min-width: 170px;
`;

const ContactLine = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  color: #71838D;
  font-size: 10px;

  svg {
    flex-shrink: 0;
  }

  span {
    overflow-wrap: anywhere;
  }
`;

const LocationText = styled.div`
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 10px;
  color: #667983;
  min-width: 100px;

  svg {
    flex-shrink: 0;
  }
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

  &:hover {
    color: #116574;
  }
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
    const s = normalize($status);
    if (s === "active" || s === "approved") return "#E6F5EC";
    if (s === "pending") return "#FFF4DF";
    if (s === "inactive" || s === "rejected") return "#FCECEC";
    return "#EFF2F4";
  }};

  color: ${({ $status }) => {
    const s = normalize($status);
    if (s === "active" || s === "approved") return "#26845D";
    if (s === "pending") return "#B47C25";
    if (s === "inactive" || s === "rejected") return "#C25A5A";
    return "#697A84";
  }};
`;

const StatusDot = styled.span`
  width: 6px;
  height: 6px;
  flex-shrink: 0;
  border-radius: 50%;

  background: ${({ $status }) => {
    const s = normalize($status);
    if (s === "active" || s === "approved") return "#26845D";
    if (s === "pending") return "#C28A32";
    if (s === "inactive" || s === "rejected") return "#C25A5A";
    return "#697A84";
  }};
`;

const ActionGroup = styled.div`
  display: flex;
  gap: 5px;
  align-items: center;
`;

const ActionButton = styled.button`
  width: 31px;
  height: 31px;
  flex-shrink: 0;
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
  min-width: 32px;
  height: 32px;
  padding: 0 7px;
  border-radius: 6px;
  border: 1px solid #E2E8EA;
  background: ${({ $active }) =>
    $active ? "#167D8D" : "white"};
  color: ${({ $active }) =>
    $active ? "white" : "#52636D"};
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
  width: 100%;
  min-width: 0;
  background: white;
  border: 1px solid #E5EAED;
  border-radius: 12px;
  padding: 22px;
  box-sizing: border-box;

  @media (max-width: 600px) {
    padding: 16px;
  }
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
  min-width: 0;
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
    min-width: 0;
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

const QuickText = styled.div`
  min-width: 0;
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

// ==================================================
// EDIT VENDOR MODAL STYLES
// ==================================================

const ModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 2000;
  background: rgba(7, 27, 43, 0.55);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  overflow-y: auto;
`;

const EditModal = styled.div`
  width: 100%;
  max-width: 680px;
  max-height: calc(100vh - 40px);
  overflow-y: auto;
  background: #ffffff;
  border-radius: 14px;
  padding: 26px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
  box-sizing: border-box;
  margin: auto;

  @media (max-width: 550px) {
    padding: 18px;
  }
`;

const ModalHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 15px;
  padding-bottom: 20px;
  border-bottom: 1px solid #e8edef;
  margin-bottom: 22px;
`;

const ModalTitle = styled.h2`
  margin: 0 0 7px;
  color: #243746;
  font-size: 19px;
  font-weight: 700;
`;

const ModalDescription = styled.p`
  margin: 0;
  color: #84939b;
  font-size: 12px;
  line-height: 1.6;
`;

const CloseButton = styled.button`
  width: 34px;
  height: 34px;
  border: 1px solid #e5eaed;
  border-radius: 7px;
  background: #ffffff;
  color: #617681;
  display: grid;
  place-items: center;
  cursor: pointer;
  flex-shrink: 0;

  &:hover {
    background: #fcecec;
    color: #c25a5a;
  }
`;

const EditForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 25px;
`;

const FormGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;

  @media (max-width: 500px) {
    grid-template-columns: 1fr;
    gap: 14px;
  }
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
`;

const FormLabel = styled.label`
  color: #536771;
  font-size: 11px;
  font-weight: 650;
`;

const FormInput = styled.input`
  width: 100%;
  height: 42px;
  padding: 0 12px;
  box-sizing: border-box;
  border: 1px solid #dce5e8;
  border-radius: 7px;
  background: #ffffff;
  color: #243746;
  outline: none;
  font-size: 12px;

  &:focus {
    border-color: #167d8d;
    box-shadow: 0 0 0 3px rgba(22, 125, 141, 0.1);
  }
`;

const FormSelect = styled.select`
  width: 100%;
  height: 42px;
  padding: 0 12px;
  box-sizing: border-box;
  border: 1px solid #dce5e8;
  border-radius: 7px;
  background: #ffffff;
  color: #243746;
  outline: none;
  font-size: 12px;

  &:focus {
    border-color: #167d8d;
  }
`;

const ModalActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  padding-top: 18px;
  border-top: 1px solid #e8edef;

  @media (max-width: 400px) {
    flex-direction: column-reverse;

    button {
      width: 100%;
    }
  }
`;

const CancelButton = styled.button`
  padding: 11px 18px;
  border: 1px solid #dce5e8;
  border-radius: 7px;
  background: #ffffff;
  color: #536771;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    background: #f5f8f9;
  }
`;

const SaveButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 11px 18px;
  border: none;
  border-radius: 7px;
  background: #167d8d;
  color: #ffffff;
  font-size: 12px;
  font-weight: 650;
  cursor: pointer;

  &:hover {
    background: #116574;
  }
`;
