
import React, {
  useCallback,
  useEffect,
  useMemo,
  useState
} from "react";
import styled from "styled-components";
import {
  useNavigate,
  useParams
} from "react-router-dom";
import {
  Building2,
  Edit,
  FileText,
  Star,
  Download,
  BriefcaseBusiness,
  User,
  FolderOpen,
  X,
  ChevronRight,
  Plus,
  Search,
  SearchX,
  SlidersHorizontal,
  LayoutGrid,
  List,
  Mail,
  MapPin,
  ArrowLeft,
  CreditCard,
  CheckCircle2
} from "lucide-react";

import {
  EditButton,
  ProfileCard,
  ProfileTop,
  CompanyLogo,
  CompanyInfo,
  SectionGrid,
  SectionTitle,
  DetailRow,
  Rating,
  Tabs,
  TabButton,
  TableWrapper,
  Table,
  StatusText,
  DocumentItem,
  DocumentInfo,
  ViewButton,
  EmptyMessage,
  FormGrid,
  FormGroup,
  FormActions,
  PrimaryButton,
  BackButton,
  Toolbar,
  SearchBox,
  ToolButton,
  SortBox,
  ViewToggle,
  ViewOption,
  FilterPanel,
  EmptyPanel,
  EmptyIcon,
  VendorGrid,
  VendorCard,
  CardTop,
  InfoLine,
  CardFooter,
  ClickableRow,
  MeterTrack,
  Toast
} from "./styleComponents";

import AppLayout, {
  PageHeading,
  StatsRow,
  PrimaryButton as LayoutPrimaryButton,
  SecondaryButton
} from "../AppLayout";
import {
  downloadCSV,
  downloadFile,
  fileDateStamp,
} from "../../utils/downloads";
import { addNotification } from "../Notifications/notificationStore";

// Same options as the Vendor Registration form.
const CATEGORY_OPTIONS = [
  "IT Services",
  "Manufacturing",
  "Raw Materials",
  "Transportation",
  "Marketing",
  "Construction",
  "Consulting",
  "Healthcare",
  "Financial Services",
  "Other",
];
const STATUS_OPTIONS = ["Active", "Pending", "Approved", "Inactive"];
const PAYMENT_TERMS = ["Immediate", "Net 15", "Net 30", "Net 45", "Net 60"];

const SORT_OPTIONS = [
  ["rating", "Highest rating"],
  ["newest", "Newest first"],
  ["oldest", "Oldest first"],
  ["name", "Name (A–Z)"],
];

const RATING_CATEGORIES = [
  ["serviceQuality", "Service Quality"],
  ["deliveryEfficiency", "Delivery Efficiency"],
  ["pricing", "Pricing"],
  ["reliability", "Reliability"],
];

// Field names match what Vendor Registration saves.
const EDIT_FIELDS = [
  { name: "companyName", label: "Company Name", required: true },
  { name: "contactPerson", label: "Contact Person" },
  { name: "email", label: "Email Address", type: "email", required: true },
  { name: "phone", label: "Phone Number" },
  { name: "alternatePhone", label: "Alternate Phone" },
  { name: "category", label: "Business Category", options: CATEGORY_OPTIONS },
  { name: "status", label: "Vendor Status", options: STATUS_OPTIONS },
  { name: "website", label: "Website" },
  { name: "taxId", label: "Tax ID / GST Number" },
  { name: "registrationNumber", label: "Registration Number" },
  { name: "paymentTerms", label: "Payment Terms", options: PAYMENT_TERMS },
  { name: "city", label: "City" },
  { name: "state", label: "State" },
  { name: "postalCode", label: "Postal Code" },
  { name: "country", label: "Country" },
  { name: "address", label: "Address", wide: true, textarea: true },
  { name: "services", label: "Services Offered", wide: true, textarea: true },
  { name: "notes", label: "Notes", wide: true, textarea: true },
];

const readStorage = (key) => {
  try {
    const value = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
};

const getVendorName = (vendor) =>
  vendor?.companyName || vendor?.name || "Unnamed Vendor";
const getVendorId = (vendor) => vendor?.id || vendor?.email || "";
const getVendorStatus = (vendor) => vendor?.status || "Pending";

// Registration saves rating: 0, which means "not rated yet".
const getRating = (vendor) => {
  const value = Number(vendor?.rating);
  return Number.isFinite(value) && value > 0 ? value : 0;
};

const hasValue = (value) =>
  value !== undefined && value !== null && String(value).trim() !== "";

const formatDate = (date) => {
  if (!date) return "";
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return String(date);
  return parsed.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const formatCurrency = (value) =>
  hasValue(value) && Number.isFinite(Number(value))
    ? `₹${Number(value).toLocaleString("en-IN")}`
    : "—";

const maskAccount = (value) =>
  hasValue(value) && String(value).length > 4
    ? `•••• ${String(value).slice(-4)}`
    : value;

// Same rule Contract Management uses.
const getContractStatus = (contract) => {
  if (!contract.startDate || !contract.endDate) return contract.status || "Pending";
  const today = new Date();
  if (today < new Date(contract.startDate)) return "Upcoming";
  if (today > new Date(contract.endDate)) return "Expired";
  return "Active";
};

const belongsToVendor = (item, vendor) => {
  const itemId = item.vendorId || item.vendor?.id;
  const itemEmail = item.vendorEmail || item.vendor?.email;

  return (
    (hasValue(itemId) && String(itemId) === String(getVendorId(vendor))) ||
    (hasValue(itemEmail) &&
      hasValue(vendor.email) &&
      itemEmail.toLowerCase() === vendor.email.toLowerCase())
  );
};

const VendorProfile = () => {
  const navigate = useNavigate();
  const { vendorId } = useParams();

  const [vendors, setVendors] = useState([]);
  const [contracts, setContracts] = useState([]);
  const [documents, setDocuments] = useState([]);

  // Vendor list
  const [searchTerm, setSearchTerm] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [statusFilter, setStatusFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [sortBy, setSortBy] = useState("rating");
  const [viewMode, setViewMode] = useState(
    () => localStorage.getItem("vendorProfileView") || "grid"
  );

  // Vendor details
  const [activeTab, setActiveTab] = useState("Overview");
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({});
  const [editErrors, setEditErrors] = useState({});
  const [showRatingForm, setShowRatingForm] = useState(false);
  const [ratingData, setRatingData] = useState({});
  const [toast, setToast] = useState("");

  // Load vendor, contract and document data
  const loadData = useCallback(() => {
    setVendors(readStorage("vendors"));
    setContracts(readStorage("contracts"));
    setDocuments(readStorage("documents"));
  }, []);

  useEffect(() => {
    loadData();
    window.addEventListener("focus", loadData);
    window.addEventListener("storage", loadData);
    return () => {
      window.removeEventListener("focus", loadData);
      window.removeEventListener("storage", loadData);
    };
  }, [loadData]);

  useEffect(() => {
    localStorage.setItem("vendorProfileView", viewMode);
  }, [viewMode]);

  useEffect(() => {
    setActiveTab("Overview");
    setIsEditing(false);
    setShowRatingForm(false);
    window.scrollTo(0, 0);
  }, [vendorId]);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(""), 2600);
    return () => clearTimeout(timer);
  }, [toast]);

  const vendor = useMemo(
    () =>
      vendorId
        ? vendors.find(
            (item) =>
              String(item.id) === String(vendorId) ||
              (item.email &&
                item.email.toLowerCase() === String(vendorId).toLowerCase())
          ) || null
        : null,
    [vendors, vendorId]
  );

  const vendorContracts = useMemo(
    () => (vendor ? contracts.filter((item) => belongsToVendor(item, vendor)) : []),
    [contracts, vendor]
  );

  const vendorDocuments = useMemo(
    () => (vendor ? documents.filter((item) => belongsToVendor(item, vendor)) : []),
    [documents, vendor]
  );

  const contractCountFor = (item) =>
    contracts.filter((contract) => belongsToVendor(contract, item)).length;


  // ---------------- LIST: SEARCH, FILTER, SORT ----------------

  const categories = useMemo(
    () => [...new Set(vendors.map((item) => item.category).filter(Boolean))].sort(),
    [vendors]
  );

  const filteredVendors = useMemo(() => {
    const search = searchTerm.trim().toLowerCase();
    const created = (item) => new Date(item.createdAt || 0).getTime() || 0;

    return vendors
      .filter((item) => {
        const text = [
          getVendorName(item),
          item.id,
          item.city,
          item.state,
          item.contactPerson,
          item.email,
          item.phone,
          item.category,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();

        return (
          (!search || text.includes(search)) &&
          (statusFilter === "All" ||
            getVendorStatus(item).toLowerCase() === statusFilter.toLowerCase()) &&
          (categoryFilter === "All" || item.category === categoryFilter)
        );
      })
      .sort((a, b) => {
        if (sortBy === "newest") return created(b) - created(a);
        if (sortBy === "oldest") return created(a) - created(b);
        if (sortBy === "name") return getVendorName(a).localeCompare(getVendorName(b));
        return (
          getRating(b) - getRating(a) ||
          getVendorName(a).localeCompare(getVendorName(b))
        );
      });
  }, [vendors, searchTerm, statusFilter, categoryFilter, sortBy]);

  const activeFilterCount =
    (statusFilter !== "All" ? 1 : 0) + (categoryFilter !== "All" ? 1 : 0);

  const clearFilters = () => {
    setSearchTerm("");
    setStatusFilter("All");
    setCategoryFilter("All");
  };

  // ---------------- ACTIONS ----------------


  const openProfile = (item) =>
    navigate(`/vendor-profile/${encodeURIComponent(getVendorId(item))}`);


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
      "Rating",
      "Contracts",
    ];
    const rows = filteredVendors.map((item) => [
      getVendorId(item),
      getVendorName(item),
      item.contactPerson || "",
      item.email || "",
      item.phone || "",
      item.category || "",
      item.city || "",
      getVendorStatus(item),
      getRating(item) || "",
      contractCountFor(item),
    ]);
    downloadCSV(`vendor-profiles-${fileDateStamp()}.csv`, headers, rows);
    setToast(`${rows.length} vendor(s) exported.`);
  };

  const saveVendor = (updatedVendor) => {
    const updatedVendors = vendors.map((item) =>
      String(getVendorId(item)) === String(getVendorId(vendor)) ? updatedVendor : item
    );
    localStorage.setItem("vendors", JSON.stringify(updatedVendors));
    setVendors(updatedVendors);
  };

  // Edit vendor
  const startEditing = () => {
    setEditData({
      ...vendor,
      companyName: getVendorName(vendor),
      status: getVendorStatus(vendor),
      paymentTerms: vendor.paymentTerms || "Net 30",
      taxId: vendor.taxId || vendor.gst || "",
    });
    setEditErrors({});
    setShowRatingForm(false);
    setIsEditing(true);
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditData((previous) => ({ ...previous, [name]: value }));
    setEditErrors((previous) => ({ ...previous, [name]: "" }));
  };

  const handleSave = (e) => {
    e.preventDefault();

    const companyName = (editData.companyName || "").trim();
    const email = (editData.email || "").trim().toLowerCase();
    const errors = {};

    if (!companyName) errors.companyName = "Company name is required";
    if (!email) errors.email = "Email address is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      errors.email = "Enter a valid email address";
    else if (
      vendors.some(
        (item) =>
          String(getVendorId(item)) !== String(getVendorId(vendor)) &&
          item.email?.trim().toLowerCase() === email
      )
    )
      errors.email = "Vendor with this email already exists";

    if (Object.keys(errors).length) {
      setEditErrors(errors);
      return;
    }

    const trimmed = Object.fromEntries(
      Object.entries(editData).map(([key, value]) => [
        key,
        typeof value === "string" ? value.trim() : value,
      ])
    );

    saveVendor({
      ...vendor,
      ...trimmed,
      companyName,
      name: companyName,
      email,
      updatedAt: new Date().toISOString(),
    });
    setIsEditing(false);
    setToast("Vendor details updated successfully!");
  };

  // Rate vendor
  const handleOpenRatingForm = () => {
    setRatingData(
      Object.fromEntries(
        RATING_CATEGORIES.map(([key]) => [
          key,
          Number(vendor[key]) > 0 ? String(vendor[key]) : "",
        ])
      )
    );
    setIsEditing(false);
    setShowRatingForm(true);
  };

  const handleRatingSubmit = (e) => {
    e.preventDefault();

    const scores = Object.fromEntries(
      RATING_CATEGORIES.map(([key]) => [key, Number(ratingData[key])])
    );
    const values = Object.values(scores);
    if (values.some((score) => !(score >= 1 && score <= 5))) return;

    const overallRating = Number(
      (values.reduce((sum, score) => sum + score, 0) / values.length).toFixed(1)
    );

    saveVendor({
      ...vendor,
      ...scores,
      rating: overallRating,
      updatedAt: new Date().toISOString(),
    });
    setShowRatingForm(false);
    setToast("Vendor performance rating saved successfully!");
    addNotification({
      type: "performance",
      title: "Vendor Performance Update",
      message: `${getVendorName(vendor)} was rated ${overallRating} / 5.`,
    });
  };

  // Document Management stores the file as a data URL in fileData.
  const handleDownload = (doc) => {
    const source = doc.fileData || doc.fileUrl || doc.url || doc.file;
    if (!source) {
      setToast("No downloadable file is available for this document.");
      return;
    }
    downloadFile(source, doc.fileName || doc.name || "document");
  };

  const renderStars = (value, size = 14) => (
    <Rating>
      {value ? (
        <>
          <Star size={size} fill="currentColor" />
          <span>
            <strong style={{ color: "#243746" }}>{value.toFixed(1)}</strong> / 5
          </span>
        </>
      ) : (
        <>
          <Star size={size} color="#C5CFD3" />
          <span>Not rated</span>
        </>
      )}
    </Rating>
  );

  // ---------------- VENDOR LIST (/vendor-profile) ----------------

  const renderVendorList = () => (
    <>
      <PageHeading
        eyebrow="VENDOR MANAGEMENT"
        title="Vendor Profile"
        description="Your vendor profiles. Open a vendor to view ratings, contracts and documents."
        actions={
          <>
            <SecondaryButton
              type="button"
              onClick={exportVendors}
              disabled={!filteredVendors.length}
            >
              <Download size={17} />
              Export Vendors
            </SecondaryButton>

            <LayoutPrimaryButton
              type="button"
              onClick={() => navigate("/vendor-registration")}
            >
              <Plus size={18} />
              Add New Vendor
            </LayoutPrimaryButton>
          </>
        }
      />

      <Toolbar>
        <SearchBox>
          <Search size={18} />
          <input
            type="text"
            placeholder="Search by vendor name, ID, city, contact or category"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            aria-label="Search vendors"
          />
          {searchTerm && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => setSearchTerm("")}
            >
              <X size={16} />
            </button>
          )}
        </SearchBox>

        <ToolButton
          type="button"
          $active={showFilters}
          onClick={() => setShowFilters((previous) => !previous)}
        >
          <SlidersHorizontal size={17} />
          Filters
          {activeFilterCount > 0 && <small>{activeFilterCount}</small>}
        </ToolButton>

        <SortBox>
          <span>Sort</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort vendors"
          >
            {SORT_OPTIONS.map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </SortBox>

        <ViewToggle>
          <ViewOption
            type="button"
            aria-label="Grid view"
            $active={viewMode === "grid"}
            onClick={() => setViewMode("grid")}
          >
            <LayoutGrid size={17} />
          </ViewOption>
          <ViewOption
            type="button"
            aria-label="List view"
            $active={viewMode === "list"}
            onClick={() => setViewMode("list")}
          >
            <List size={17} />
          </ViewOption>
        </ViewToggle>
      </Toolbar>

      {showFilters && (
        <FilterPanel>
          <FormGroup style={{ minWidth: 200 }}>
            <label>Vendor Status</label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Statuses</option>
              {STATUS_OPTIONS.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </FormGroup>

          <FormGroup style={{ minWidth: 200 }}>
            <label>Business Category</label>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              <option value="All">All Categories</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </FormGroup>

          <SecondaryButton type="button" onClick={clearFilters}>
            Clear All
          </SecondaryButton>
        </FilterPanel>
      )}

      {vendors.length === 0 ? (
        <EmptyPanel>
          <EmptyIcon>
            <Building2 size={28} />
          </EmptyIcon>
          <h3>No vendors yet</h3>
          <p>
            Register your first vendor with its category, contact details and
            business information to view its profile.
          </p>
          <EditButton
            type="button"
            onClick={() => navigate("/vendor-registration")}
          >
            <Plus size={17} />
            Add New Vendor
          </EditButton>
        </EmptyPanel>
      ) : filteredVendors.length === 0 ? (
        <EmptyPanel>
          <EmptyIcon>
            <SearchX size={28} />
          </EmptyIcon>
          <h3>No vendors match your search</h3>
          <p>
            Try a different vendor name, ID, city or contact, or clear the
            filters to see all vendors.
          </p>
          <SecondaryButton type="button" onClick={clearFilters}>
            Clear Filters
          </SecondaryButton>
        </EmptyPanel>
      ) : viewMode === "grid" ? (
        <VendorGrid>
          {filteredVendors.map((item) => {
            const count = contractCountFor(item);
            const place = [item.city, item.state].filter(Boolean).join(", ");

            return (
              <VendorCard
                type="button"
                key={getVendorId(item)}
                onClick={() => openProfile(item)}
              >
                <CardTop>
                  <CompanyLogo>
                    {getVendorName(item).charAt(0).toUpperCase()}
                  </CompanyLogo>
                  <div>
                    <h4>{getVendorName(item)}</h4>
                    <p>ID: {getVendorId(item)}</p>
                  </div>
                  <StatusText $status={getVendorStatus(item)}>
                    {getVendorStatus(item)}
                  </StatusText>
                </CardTop>

                <InfoLine>
                  <BriefcaseBusiness size={14} />
                  <em>{item.category || "Category not provided"}</em>
                </InfoLine>
                <InfoLine>
                  <User size={14} />
                  <em>{item.contactPerson || "Contact not provided"}</em>
                </InfoLine>
                <InfoLine>
                  <Mail size={14} />
                  <em>{item.email || "Email not provided"}</em>
                </InfoLine>
                <InfoLine>
                  <MapPin size={14} />
                  <em>{place || "Location not provided"}</em>
                </InfoLine>

                <CardFooter>
                  {renderStars(getRating(item), 13)}
                  <span>
                    {count} {count === 1 ? "contract" : "contracts"}
                  </span>
                  <b>
                    View <ChevronRight size={15} />
                  </b>
                </CardFooter>
              </VendorCard>
            );
          })}
        </VendorGrid>
      ) : (
        <ProfileCard style={{ padding: 0, overflow: "hidden" }}>
          <TableWrapper>
            <Table>
              <thead>
                <tr>
                  <th>Vendor</th>
                  <th>Category</th>
                  <th>Contact Person</th>
                  <th>Location</th>
                  <th>Rating</th>
                  <th>Contracts</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredVendors.map((item) => (
                  <ClickableRow
                    key={getVendorId(item)}
                    tabIndex={0}
                    onClick={() => openProfile(item)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") openProfile(item);
                    }}
                  >
                    <td>
                      <strong>{getVendorName(item)}</strong>
                      <br />
                      <small style={{ color: "#77858E" }}>
                        ID: {getVendorId(item)}
                      </small>
                    </td>
                    <td>{item.category || "—"}</td>
                    <td>{item.contactPerson || "—"}</td>
                    <td>
                      {[item.city, item.state].filter(Boolean).join(", ") || "—"}
                    </td>
                    <td>{renderStars(getRating(item), 13)}</td>
                    <td>{contractCountFor(item)}</td>
                    <td>
                      <StatusText $status={getVendorStatus(item)}>
                        {getVendorStatus(item)}
                      </StatusText>
                    </td>
                  </ClickableRow>
                ))}
              </tbody>
            </Table>
          </TableWrapper>
        </ProfileCard>
      )}
    </>
  );

  // ---------------- VENDOR DETAILS (/vendor-profile/:vendorId) ----------------

  const renderDetailRows = (rows) =>
    rows.map(([label, value]) => (
      <DetailRow key={label}>
        <span>{label}</span>
        <strong>{hasValue(value) ? value : "Not provided"}</strong>
      </DetailRow>
    ));

  const renderVendorDetails = () => {
    if (!vendor) {
      return (
        <>
          <BackButton type="button" onClick={() => navigate("/vendor-profile")}>
            <ArrowLeft size={16} />
            All Vendor Profiles
          </BackButton>

          <EmptyPanel>
            <EmptyIcon>
              <SearchX size={28} />
            </EmptyIcon>
            <h3>Vendor not found</h3>
            <p>
              This vendor may have been removed or the link is incorrect.
              Choose a vendor from your vendor profiles.
            </p>
            <EditButton type="button" onClick={() => navigate("/vendor-profile")}>
              View All Vendors
            </EditButton>
          </EmptyPanel>
        </>
      );
    }

    const rating = getRating(vendor);
    const activeContracts = vendorContracts.filter(
      (item) => getContractStatus(item) === "Active"
    ).length;
    const tabs = [
      ["Overview", null],
      ["Contracts", vendorContracts.length],
      ["Documents", vendorDocuments.length],
    ];

    return (
      <>
        <BackButton type="button" onClick={() => navigate("/vendor-profile")}>
          <ArrowLeft size={16} />
          All Vendor Profiles
        </BackButton>

        <PageHeading
          eyebrow="VENDOR MANAGEMENT"
          title="Vendor Profile"
          description="View and manage complete vendor information."
          actions={
            <>
              <SecondaryButton type="button" onClick={handleOpenRatingForm}>
                <Star size={17} />
                Rate Vendor
              </SecondaryButton>

              <LayoutPrimaryButton
                type="button"
                onClick={isEditing ? () => setIsEditing(false) : startEditing}
              >
                <Edit size={17} />
                {isEditing ? "Cancel Edit" : "Edit Vendor"}
              </LayoutPrimaryButton>
            </>
          }
        />

        {/* Vendor information */}
        <ProfileCard>
          <ProfileTop>
            <CompanyLogo>{getVendorName(vendor).charAt(0).toUpperCase()}</CompanyLogo>

            <CompanyInfo>
              <h2>{getVendorName(vendor)}</h2>
              <p>Vendor ID: {getVendorId(vendor)}</p>
              <p>{vendor.category || "Category not provided"}</p>
            </CompanyInfo>

            <StatusText $status={getVendorStatus(vendor)}>
              {getVendorStatus(vendor)}
            </StatusText>
          </ProfileTop>
        </ProfileCard>

        {/* Edit vendor form */}
        {isEditing && (
          <ProfileCard>
            <SectionTitle>
              <Edit size={18} />
              Edit Vendor Information
            </SectionTitle>

            <form onSubmit={handleSave} noValidate>
              <FormGrid>
                {EDIT_FIELDS.map((field) => (
                  <FormGroup
                    key={field.name}
                    $wide={field.wide}
                    $error={Boolean(editErrors[field.name])}
                  >
                    <label htmlFor={`edit-${field.name}`}>
                      {field.label}
                      {field.required && " *"}
                    </label>

                    {field.options ? (
                      <select
                        id={`edit-${field.name}`}
                        name={field.name}
                        value={editData[field.name] || ""}
                        onChange={handleEditChange}
                      >
                        {field.name === "category" && (
                          <option value="">Select category</option>
                        )}
                        {field.options.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                        {editData[field.name] &&
                          !field.options.includes(editData[field.name]) && (
                            <option value={editData[field.name]}>
                              {editData[field.name]}
                            </option>
                          )}
                      </select>
                    ) : field.textarea ? (
                      <textarea
                        id={`edit-${field.name}`}
                        name={field.name}
                        value={editData[field.name] || ""}
                        onChange={handleEditChange}
                      />
                    ) : (
                      <input
                        id={`edit-${field.name}`}
                        type={field.type || "text"}
                        name={field.name}
                        value={editData[field.name] || ""}
                        onChange={handleEditChange}
                      />
                    )}

                    {editErrors[field.name] && <small>{editErrors[field.name]}</small>}
                  </FormGroup>
                ))}
              </FormGrid>

              <FormActions>
                <SecondaryButton type="button" onClick={() => setIsEditing(false)}>
                  Cancel
                </SecondaryButton>
                <PrimaryButton type="submit">Save Changes</PrimaryButton>
              </FormActions>
            </form>
          </ProfileCard>
        )}

        {/* Rate vendor form */}
        {showRatingForm && (
          <ProfileCard>
            <SectionTitle>
              <Star size={18} />
              Rate Vendor Performance
            </SectionTitle>

            <RatingDescription>
              Select a score from 1 to 5 for each performance category.
            </RatingDescription>

            <form onSubmit={handleRatingSubmit}>
              <FormGrid>
                {RATING_CATEGORIES.map(([name, label]) => (
                  <FormGroup key={name}>
                    <label htmlFor={`rate-${name}`}>{label} (1 to 5)</label>
                    <select
                      id={`rate-${name}`}
                      name={name}
                      required
                      value={ratingData[name] || ""}
                      onChange={(e) =>
                        setRatingData((previous) => ({
                          ...previous,
                          [name]: e.target.value,
                        }))
                      }
                    >
                      <option value="">Select Rating</option>
                      <option value="1">1 - Poor</option>
                      <option value="2">2 - Below Average</option>
                      <option value="3">3 - Average</option>
                      <option value="4">4 - Good</option>
                      <option value="5">5 - Excellent</option>
                    </select>
                  </FormGroup>
                ))}
              </FormGrid>

              <FormActions>
                <SecondaryButton type="button" onClick={() => setShowRatingForm(false)}>
                  Cancel
                </SecondaryButton>
                <PrimaryButton type="submit">Save Rating</PrimaryButton>
              </FormActions>
            </form>
          </ProfileCard>
        )}

        {/* Statistics */}
        <StatsRow
          stats={[
            {
              title: "Total Contracts",
              value: vendorContracts.length,
              description: `${activeContracts} active`,
              icon: FileText,
              color: "#167D8D",
              background: "#E3F3F4",
            },
            {
              title: "Active Contracts",
              value: activeContracts,
              description: "Currently in effect",
              icon: CheckCircle2,
              color: "#26845D",
              background: "#E5F4EC",
            },
            {
              title: "Total Documents",
              value: vendorDocuments.length,
              description: "Uploaded in Document Management",
              icon: FolderOpen,
              color: "#6377B8",
              background: "#ECEFFD",
            },
            {
              title: "Vendor Rating",
              value: rating ? `${rating} / 5` : "Not rated",
              description: "Vendor Performance",
              icon: Star,
              color: "#C28A32",
              background: "#FFF4DF",
            },
          ]}
        />

        {/* Profile tabs */}
        <ProfileCard>
          <Tabs>
            {tabs.map(([tab, count]) => (
              <TabButton
                type="button"
                key={tab}
                $active={activeTab === tab}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
                {count !== null && ` (${count})`}
              </TabButton>
            ))}
          </Tabs>

          {activeTab === "Overview" && (
            <SectionGrid>
              <div>
                <SectionTitle>
                  <User size={18} />
                  Contact Information
                </SectionTitle>
                {renderDetailRows([
                  ["Contact Person", vendor.contactPerson],
                  ["Email Address", vendor.email],
                  ["Phone Number", vendor.phone],
                  ["Alternate Phone", vendor.alternatePhone],
                ])}
              </div>

              <div>
                <SectionTitle>
                  <BriefcaseBusiness size={18} />
                  Business Information
                </SectionTitle>
                {renderDetailRows([
                  ["Category", vendor.category],
                  ["Website", vendor.website],
                  ["Tax ID / GST Number", vendor.taxId || vendor.gst],
                  ["Registration Number", vendor.registrationNumber],
                  [
                    "Registration Date",
                    formatDate(vendor.registrationDate || vendor.createdAt),
                  ],
                ])}
              </div>

              <div>
                <SectionTitle>
                  <MapPin size={18} />
                  Address
                </SectionTitle>
                {renderDetailRows([
                  ["Address", vendor.address],
                  ["City", vendor.city],
                  ["State", vendor.state],
                  ["Postal Code", vendor.postalCode],
                  ["Country", vendor.country],
                ])}
              </div>

              <div>
                <SectionTitle>
                  <CreditCard size={18} />
                  Banking &amp; Payment
                </SectionTitle>
                {renderDetailRows([
                  ["Payment Terms", vendor.paymentTerms],
                  ["Bank Name", vendor.bankName],
                  ["Account Holder", vendor.accountHolder],
                  ["Account Number", maskAccount(vendor.accountNumber)],
                  ["IFSC Code", vendor.ifscCode],
                ])}
              </div>

              <div>
                <SectionTitle>
                  <Star size={18} />
                  Performance Ratings
                </SectionTitle>
                {RATING_CATEGORIES.map(([key, label]) => {
                  const score = Number(vendor[key]) || 0;
                  return (
                    <div key={key}>
                      <DetailRow>
                        <span>{label}</span>
                        <strong>{score ? `${score} / 5 ⭐` : "Not rated"}</strong>
                      </DetailRow>
                      <MeterTrack $value={(score / 5) * 100} />
                    </div>
                  );
                })}
                <DetailRow>
                  <span>Overall Rating</span>
                  <strong>{rating ? `${rating} / 5 ⭐` : "Not rated"}</strong>
                </DetailRow>
              </div>

              <div>
                <SectionTitle>
                  <FileText size={18} />
                  Services &amp; Notes
                </SectionTitle>
                {renderDetailRows([
                  ["Services Offered", vendor.services],
                  ["Notes", vendor.notes],
                ])}
              </div>
            </SectionGrid>
          )}

          {activeTab === "Contracts" && (
            <>
              <SectionTitle>
                <FileText size={18} />
                Vendor Contracts
              </SectionTitle>

              {vendorContracts.length === 0 ? (
                <EmptyMessage>No contracts found for this vendor.</EmptyMessage>
              ) : (
                <TableWrapper>
                  <Table>
                    <thead>
                      <tr>
                        <th>Contract ID</th>
                        <th>Contract Type</th>
                        <th>Start Date</th>
                        <th>End Date</th>
                        <th>Contract Value</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {vendorContracts.map((contract, index) => {
                        const status = getContractStatus(contract);
                        return (
                          <tr key={contract.id || index}>
                            <td>{contract.contractId || contract.id || "—"}</td>
                            <td>
                              {contract.contractType ||
                                contract.contractName ||
                                contract.name ||
                                "—"}
                            </td>
                            <td>{formatDate(contract.startDate) || "—"}</td>
                            <td>{formatDate(contract.endDate) || "—"}</td>
                            <td>{formatCurrency(contract.contractValue)}</td>
                            <td>
                              <StatusText $status={status}>{status}</StatusText>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </Table>
                </TableWrapper>
              )}
            </>
          )}

          {activeTab === "Documents" && (
            <>
              <SectionTitle>
                <FileText size={18} />
                Vendor Documents
              </SectionTitle>

              {vendorDocuments.length === 0 ? (
                <EmptyMessage>No documents found for this vendor.</EmptyMessage>
              ) : (
                vendorDocuments.map((doc, index) => (
                  <DocumentItem key={doc.id || index}>
                    <DocumentInfo>
                      <FileText size={22} />
                      <div>
                        <h4>
                          {doc.documentName ||
                            doc.name ||
                            doc.fileName ||
                            "Untitled Document"}
                        </h4>
                        <p>
                          {doc.documentType || doc.type || "Document"}
                          {" • "}
                          {formatDate(doc.uploadedAt || doc.uploadDate || doc.date) ||
                            "Date not available"}
                        </p>
                      </div>
                    </DocumentInfo>

                    <ViewButton type="button" onClick={() => handleDownload(doc)}>
                      <Download size={15} />
                      Download
                    </ViewButton>
                  </DocumentItem>
                ))
              )}
            </>
          )}
        </ProfileCard>
      </>
    );
  };

  return (
    <AppLayout
      title="Vendor Profile"
      breadcrumbs={
        vendor
          ? ["Vendor Management", "Vendor Profile", getVendorName(vendor)]
          : ["Vendor Management", "Vendor Profile"]
      }
    >
      {vendorId ? renderVendorDetails() : renderVendorList()}

      {toast && (
        <Toast role="status">
          <CheckCircle2 size={18} color="#7FD3C0" />
          {toast}
        </Toast>
      )}
    </AppLayout>
  );
};

export default VendorProfile;


const RatingDescription = styled.p`
  margin: 0 0 18px;
  color: #77858E;
  font-size: 13px;
`;
