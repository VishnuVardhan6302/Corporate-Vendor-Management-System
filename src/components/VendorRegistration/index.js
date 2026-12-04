
import React, { useState } from "react";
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
  CalendarDays,
  ChevronRight,
  Mail,
  Phone,
  MapPin,
  Globe,
  CreditCard,
  Save,
  ArrowLeft,
  CheckCircle2,
  ShieldCheck,
  User,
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

// -------------------- SIDEBAR NAVIGATION --------------------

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

// -------------------- INITIAL FORM DATA --------------------

const initialFormData = {
  companyName: "",
  contactPerson: "",
  email: "",
  phone: "",
  alternatePhone: "",
  category: "",
  website: "",
  taxId: "",
  registrationNumber: "",
  address: "",
  city: "",
  state: "",
  postalCode: "",
  country: "India",
  services: "",
  paymentTerms: "Net 30",
  bankName: "",
  accountHolder: "",
  accountNumber: "",
  ifscCode: "",
  notes: "",
};

// -------------------- HELPERS --------------------

const readStorage = (key) => {
  try {
    const data = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
};

// -------------------- MAIN COMPONENT --------------------

const VendorRegistration = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const loggedInUser = (() => {
    try {
      return JSON.parse(localStorage.getItem("loggedInUser") || "null");
    } catch {
      return null;
    }
  })();

  const userName =
    loggedInUser?.fullName ||
    loggedInUser?.name ||
    "Admin User";

  // -------------------- NAVIGATION --------------------

  const navigateTo = (path) => {
    if (path === "/vendor-profile") {
      navigate("/vendors");
    } else {
      navigate(path);
    }

    setSidebarOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    navigate("/login");
  };

  // -------------------- FORM HANDLING --------------------

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
      submit: "",
    }));

    setSuccessMessage("");
  };

  // -------------------- VALIDATION --------------------

  const validateForm = () => {
    const newErrors = {};

    if (!formData.companyName.trim()) {
      newErrors.companyName = "Company name is required";
    }

    if (!formData.contactPerson.trim()) {
      newErrors.contactPerson = "Contact person is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email address is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Enter a valid email address";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^[+]?[0-9\s()-]{7,20}$/.test(formData.phone)) {
      newErrors.phone = "Enter a valid phone number";
    }

    if (!formData.category) {
      newErrors.category = "Please select a category";
    }

    if (!formData.address.trim()) {
      newErrors.address = "Address is required";
    }

    if (!formData.city.trim()) {
      newErrors.city = "City is required";
    }

    if (!formData.state.trim()) {
      newErrors.state = "State is required";
    }

    if (!formData.postalCode.trim()) {
      newErrors.postalCode = "Postal code is required";
    }

    if (!formData.country.trim()) {
      newErrors.country = "Country is required";
    }

    if (
      formData.website &&
      !/^(https?:\/\/)?([\w-]+\.)+[\w-]{2,}(\/.*)?$/i.test(
        formData.website
      )
    ) {
      newErrors.website = "Enter a valid website URL";
    }

    return newErrors;
  };

  // -------------------- SUBMIT FORM --------------------

  const handleSubmit = (e) => {
    e.preventDefault();

    setSuccessMessage("");

    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);

    try {
      const existingVendors = readStorage("vendors");

      const normalizedEmail = formData.email.trim().toLowerCase();

      const duplicate = existingVendors.some(
        (vendor) =>
          vendor.email?.trim().toLowerCase() === normalizedEmail
      );

      if (duplicate) {
        setErrors({
          email: "Vendor with this email already exists",
        });

        setIsSubmitting(false);
        return;
      }

      const newVendor = {
        id: `VEN-${Date.now()}`,

        companyName: formData.companyName.trim(),
        name: formData.companyName.trim(),

        contactPerson: formData.contactPerson.trim(),
        email: normalizedEmail,
        phone: formData.phone.trim(),
        alternatePhone: formData.alternatePhone.trim(),

        category: formData.category,
        website: formData.website.trim(),

        taxId: formData.taxId.trim(),
        registrationNumber: formData.registrationNumber.trim(),

        address: formData.address.trim(),
        city: formData.city.trim(),
        state: formData.state.trim(),
        postalCode: formData.postalCode.trim(),
        country: formData.country.trim(),

        services: formData.services.trim(),

        paymentTerms: formData.paymentTerms,
        bankName: formData.bankName.trim(),
        accountHolder: formData.accountHolder.trim(),
        accountNumber: formData.accountNumber.trim(),
        ifscCode: formData.ifscCode.trim(),

        notes: formData.notes.trim(),

        status: "Pending",
        rating: 0,
        contracts: [],
        documents: [],

        performance: {
          quality: 0,
          delivery: 0,
          communication: 0,
          overall: 0,
        },

        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      const updatedVendors = [
        ...existingVendors,
        newVendor,
      ];

      localStorage.setItem(
        "vendors",
        JSON.stringify(updatedVendors)
      );

      localStorage.setItem(
        "selectedVendor",
        JSON.stringify(newVendor)
      );

      setSuccessMessage("Vendor registered successfully!");

      setFormData(initialFormData);
      setErrors({});

      setTimeout(() => {
        navigate("/vendors");
      }, 1000);

    } catch (error) {
      console.error("Registration error:", error);

      setErrors({
        submit: "Unable to save vendor details. Please try again.",
      });

      setIsSubmitting(false);
    }
  };

  // -------------------- INPUT FIELD --------------------

  const renderInput = ({
    label,
    name,
    placeholder,
    icon: Icon,
    required = false,
    type = "text",
  }) => (
    <FormGroup>
      <FormLabel>
        {label}
        {required && <Required>*</Required>}
      </FormLabel>

      <InputWrapper $error={errors[name]}>
        {Icon && <Icon size={17} />}

        <FormInput
          type={type}
          name={name}
          value={formData[name]}
          onChange={handleChange}
          placeholder={placeholder}
        />
      </InputWrapper>

      {errors[name] && (
        <ErrorText>{errors[name]}</ErrorText>
      )}
    </FormGroup>
  );

  // -------------------- PAGE UI --------------------

  return (
    <PageWrapper>

      {/* MOBILE OVERLAY */}

      {sidebarOpen && (
        <MobileOverlay
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ================= SIDEBAR ================= */}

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

            const isActive =
              location.pathname === item.path;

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
              Manage your vendors and business relationships
              in one place.
            </HelpText>
          </HelpCard>

          <LogoutButton onClick={handleLogout}>
            <LogOut size={18} />
            <span>Logout</span>
          </LogoutButton>

        </SidebarBottom>
      </Sidebar>

      {/* ================= MAIN CONTENT ================= */}

      <MainContent>

        {/* TOP HEADER */}

        <TopHeader>

          <HeaderLeft>

            <MobileMenu
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
            >
              <Menu size={23} />
            </MobileMenu>

            <HeaderHeading>
              <PageTitle>Vendor Registration</PageTitle>

              <Breadcrumb>
                Home
                <ChevronRight size={13} />
                Vendor Management
                <ChevronRight size={13} />
                Vendor Registration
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

        {/* ================= REGISTRATION BODY ================= */}

        <RegistrationBody>

          <PageHeading>

            <div>
              <PageEyebrow>VENDOR MANAGEMENT</PageEyebrow>

              <RegistrationTitle>
                Register New Vendor
              </RegistrationTitle>

              <PageDescription>
                Add a new business partner and maintain their
                information in your organization.
              </PageDescription>
            </div>

            <BackButton
              type="button"
              onClick={() => navigate("/vendors")}
            >
              <ArrowLeft size={16} />
              Back to Directory
            </BackButton>

          </PageHeading>

          {successMessage && (
            <SuccessMessage>
              <CheckCircle2 size={19} />
              {successMessage}
            </SuccessMessage>
          )}

          {errors.submit && (
            <ErrorMessage>{errors.submit}</ErrorMessage>
          )}

          {/* REGISTRATION FORM */}

          <RegistrationForm onSubmit={handleSubmit}>

            {/* COMPANY INFORMATION */}

            <FormCard>

              <FormSectionHeader>
                <SectionIcon>
                  <Building2 size={21} />
                </SectionIcon>

                <div>
                  <FormSectionTitle>
                    Company Information
                  </FormSectionTitle>

                  <FormSectionDescription>
                    Enter the basic information about the vendor.
                  </FormSectionDescription>
                </div>
              </FormSectionHeader>

              <FormGrid>

                {renderInput({
                  label: "Company Name",
                  name: "companyName",
                  placeholder: "Enter company name",
                  icon: Building2,
                  required: true,
                })}

                <FormGroup>
                  <FormLabel>
                    Business Category <Required>*</Required>
                  </FormLabel>

                  <InputWrapper $error={errors.category}>
                    <BriefcaseBusiness size={17} />

                    <FormSelect
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                    >
                      <option value="">Select category</option>
                      <option value="IT Services">IT Services</option>
                      <option value="Manufacturing">Manufacturing</option>
                      <option value="Raw Materials">Raw Materials</option>
                      <option value="Transportation">Transportation</option>
                      <option value="Marketing">Marketing</option>
                      <option value="Construction">Construction</option>
                      <option value="Consulting">Consulting</option>
                      <option value="Healthcare">Healthcare</option>
                      <option value="Financial Services">Financial Services</option>
                      <option value="Other">Other</option>
                    </FormSelect>
                  </InputWrapper>

                  {errors.category && (
                    <ErrorText>{errors.category}</ErrorText>
                  )}
                </FormGroup>

                {renderInput({
                  label: "Website",
                  name: "website",
                  placeholder: "www.company.com",
                  icon: Globe,
                })}

                {renderInput({
                  label: "GST / Tax ID",
                  name: "taxId",
                  placeholder: "Enter GST number",
                  icon: FileText,
                })}

                {renderInput({
                  label: "Registration Number",
                  name: "registrationNumber",
                  placeholder: "Enter registration number",
                  icon: FileText,
                })}

                <FormGroup $full>
                  <FormLabel>Products / Services Offered</FormLabel>

                  <FormTextarea
                    name="services"
                    value={formData.services}
                    onChange={handleChange}
                    placeholder="Describe the products or services offered..."
                    rows={3}
                  />
                </FormGroup>

              </FormGrid>
            </FormCard>

            {/* CONTACT INFORMATION */}

            <FormCard>

              <FormSectionHeader>
                <SectionIcon>
                  <User size={21} />
                </SectionIcon>

                <div>
                  <FormSectionTitle>
                    Contact Information
                  </FormSectionTitle>

                  <FormSectionDescription>
                    Provide the primary vendor contact details.
                  </FormSectionDescription>
                </div>
              </FormSectionHeader>

              <FormGrid>

                {renderInput({
                  label: "Contact Person",
                  name: "contactPerson",
                  placeholder: "Enter contact person name",
                  icon: User,
                  required: true,
                })}

                {renderInput({
                  label: "Email Address",
                  name: "email",
                  placeholder: "example@company.com",
                  icon: Mail,
                  type: "email",
                  required: true,
                })}

                {renderInput({
                  label: "Phone Number",
                  name: "phone",
                  placeholder: "+91 98765 43210",
                  icon: Phone,
                  required: true,
                })}

                {renderInput({
                  label: "Alternate Phone",
                  name: "alternatePhone",
                  placeholder: "Enter alternate number",
                  icon: Phone,
                })}

              </FormGrid>
            </FormCard>

            {/* ADDRESS INFORMATION */}

            <FormCard>

              <FormSectionHeader>
                <SectionIcon>
                  <MapPin size={21} />
                </SectionIcon>

                <div>
                  <FormSectionTitle>
                    Business Address
                  </FormSectionTitle>

                  <FormSectionDescription>
                    Enter the registered business location.
                  </FormSectionDescription>
                </div>
              </FormSectionHeader>

              <FormGrid>

                {renderInput({
                  label: "Street Address",
                  name: "address",
                  placeholder: "Enter complete company address",
                  icon: MapPin,
                  required: true,
                })}

                {renderInput({
                  label: "City",
                  name: "city",
                  placeholder: "Enter city",
                  required: true,
                })}

                {renderInput({
                  label: "State",
                  name: "state",
                  placeholder: "Enter state",
                  required: true,
                })}

                {renderInput({
                  label: "Postal Code",
                  name: "postalCode",
                  placeholder: "Enter postal code",
                  required: true,
                })}

                {renderInput({
                  label: "Country",
                  name: "country",
                  placeholder: "Enter country",
                  icon: Globe,
                  required: true,
                })}

              </FormGrid>
            </FormCard>

            {/* PAYMENT INFORMATION */}

            <FormCard>

              <FormSectionHeader>
                <SectionIcon>
                  <CreditCard size={21} />
                </SectionIcon>

                <div>
                  <FormSectionTitle>
                    Payment Information
                  </FormSectionTitle>

                  <FormSectionDescription>
                    Add banking and payment details (optional).
                  </FormSectionDescription>
                </div>
              </FormSectionHeader>

              <FormGrid>

                <FormGroup>
                  <FormLabel>Payment Terms</FormLabel>

                  <InputWrapper>
                    <CreditCard size={17} />

                    <FormSelect
                      name="paymentTerms"
                      value={formData.paymentTerms}
                      onChange={handleChange}
                    >
                      <option value="Immediate">Immediate</option>
                      <option value="Net 15">Net 15</option>
                      <option value="Net 30">Net 30</option>
                      <option value="Net 45">Net 45</option>
                      <option value="Net 60">Net 60</option>
                    </FormSelect>
                  </InputWrapper>
                </FormGroup>

                {renderInput({
                  label: "Bank Name",
                  name: "bankName",
                  placeholder: "Enter bank name",
                  icon: Building2,
                })}

                {renderInput({
                  label: "Account Holder Name",
                  name: "accountHolder",
                  placeholder: "Enter account holder name",
                  icon: User,
                })}

                {renderInput({
                  label: "Account Number",
                  name: "accountNumber",
                  placeholder: "Enter account number",
                  icon: CreditCard,
                })}

                {renderInput({
                  label: "IFSC Code",
                  name: "ifscCode",
                  placeholder: "Enter IFSC code",
                })}

                <FormGroup $full>
                  <FormLabel>Additional Notes</FormLabel>

                  <FormTextarea
                    name="notes"
                    value={formData.notes}
                    onChange={handleChange}
                    placeholder="Enter any additional information..."
                    rows={3}
                  />
                </FormGroup>

              </FormGrid>
            </FormCard>

            {/* FORM ACTIONS */}

            <FormActions>

              <CancelButton
                type="button"
                onClick={() => navigate("/dashboard")}
              >
                Cancel
              </CancelButton>

              <SubmitButton
                type="submit"
                disabled={isSubmitting}
              >
                <Save size={17} />

                {isSubmitting
                  ? "Registering..."
                  : "Register Vendor"}
              </SubmitButton>

            </FormActions>

          </RegistrationForm>

          <Footer>
            <span>
              © {new Date().getFullYear()} VendorSphere Management System.
              All rights reserved.
            </span>

            <span>
              <ShieldCheck size={14} />
              Secure Vendor Management
            </span>
          </Footer>

        </RegistrationBody>
      </MainContent>
    </PageWrapper>
  );
};

export default VendorRegistration;

// ======================================================
// STYLED COMPONENTS
// ======================================================

// -------------------- PAGE LAYOUT --------------------

const PageWrapper = styled.div`
  display: flex;
  min-height: 100vh;
  background: ${COLORS.background};
  color: ${COLORS.text};
  font-family: "Inter", "Segoe UI", sans-serif;
`;

// -------------------- SIDEBAR --------------------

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
    transform: translateX(
      ${({ $open }) => ($open ? "0" : "-100%")}
    );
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

  color: ${({ $active }) =>
    $active ? "#FFFFFF" : "#B8C7D0"};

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
    color: ${({ $active }) =>
      $active ? COLORS.pale : "#91A6B4"};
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

// -------------------- MAIN CONTENT --------------------

const MainContent = styled.main`
  width: calc(100% - 270px);
  min-height: 100vh;
  margin-left: 270px;
  min-width: 0;

  @media (max-width: 1050px) {
    width: 100%;
    margin-left: 0;
  }
`;

// -------------------- HEADER --------------------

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
  min-width: 0;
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

const HeaderHeading = styled.div`
  min-width: 0;
`;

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
  font-size: 10px;
  flex-wrap: wrap;
`;

const HeaderRight = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;

  @media (max-width: 650px) {
    gap: 12px;
  }
`;

const HeaderDate = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  color: ${COLORS.muted};
  font-size: 11px;
  white-space: nowrap;

  @media (max-width: 650px) {
    display: none;
  }
`;

const NotificationButton = styled.button`
  position: relative;
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border: 1px solid ${COLORS.border};
  border-radius: 9px;
  color: ${COLORS.navy};
  background: white;
  cursor: pointer;

  &:hover {
    background: #EAF5F5;
  }
`;

const NotificationDot = styled.span`
  position: absolute;
  width: 7px;
  height: 7px;
  top: 7px;
  right: 7px;
  border-radius: 50%;
  background: #E46E65;
`;

const ProfileArea = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

const Avatar = styled.div`
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: ${COLORS.pale};
  color: ${COLORS.navy};
  display: grid;
  place-items: center;
  font-size: 13px;
  font-weight: 750;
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
  color: ${COLORS.navy};
  font-size: 11px;
`;

const ProfileRole = styled.span`
  color: ${COLORS.muted};
  font-size: 9px;
`;

// -------------------- REGISTRATION BODY --------------------

const RegistrationBody = styled.div`
  padding: 28px 34px 25px;
  max-width: 1500px;
  margin: 0 auto;

  @media (max-width: 700px) {
    padding: 22px 16px;
  }
`;

const PageHeading = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 18px;
  margin-bottom: 24px;

  @media (max-width: 650px) {
    align-items: flex-start;
    flex-direction: column;
  }
`;

const PageEyebrow = styled.div`
  color: ${COLORS.teal};
  font-size: 9px;
  letter-spacing: 1.5px;
  font-weight: 750;
  margin-bottom: 8px;
`;

const RegistrationTitle = styled.h2`
  margin: 0;
  color: ${COLORS.navy};
  font-size: 25px;
  font-weight: 750;
  letter-spacing: -0.5px;

  @media (max-width: 500px) {
    font-size: 21px;
  }
`;

const PageDescription = styled.p`
  margin: 8px 0 0;
  color: ${COLORS.muted};
  font-size: 11px;
  line-height: 1.6;
`;

const BackButton = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  border: 1px solid ${COLORS.border};
  border-radius: 8px;
  background: white;
  color: ${COLORS.teal};
  font-size: 11px;
  font-weight: 650;
  cursor: pointer;

  &:hover {
    background: #EAF5F5;
  }
`;

// -------------------- FORM --------------------

const RegistrationForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 19px;
`;

const FormCard = styled.section`
  background: ${COLORS.white};
  border: 1px solid ${COLORS.border};
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 3px 12px rgba(7, 27, 43, 0.035);

  @media (max-width: 500px) {
    padding: 17px;
  }
`;

const FormSectionHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 13px;
  padding-bottom: 19px;
  margin-bottom: 21px;
  border-bottom: 1px solid #EDF0F1;
`;

const SectionIcon = styled.div`
  width: 42px;
  height: 42px;
  border-radius: 10px;
  background: #E3F3F4;
  color: ${COLORS.teal};
  display: grid;
  place-items: center;
  flex-shrink: 0;
`;

const FormSectionTitle = styled.h3`
  margin: 0;
  color: ${COLORS.navy};
  font-size: 14px;
  font-weight: 700;
`;

const FormSectionDescription = styled.p`
  margin: 5px 0 0;
  color: ${COLORS.muted};
  font-size: 10px;
`;

const FormGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px 22px;

  @media (max-width: 650px) {
    grid-template-columns: 1fr;
  }
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
  grid-column: ${({ $full }) =>
    $full ? "1 / -1" : "auto"};
`;

const FormLabel = styled.label`
  color: ${COLORS.navy};
  font-size: 11px;
  font-weight: 650;
`;

const Required = styled.span`
  color: ${COLORS.teal};
  margin-left: 3px;
`;

const InputWrapper = styled.div`
  height: 43px;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 12px;
  border: 1px solid ${({ $error }) =>
    $error ? "#D66A6A" : COLORS.border};
  border-radius: 8px;
  background: white;
  color: ${COLORS.teal};
  transition: 0.2s ease;

  &:focus-within {
    border-color: ${COLORS.teal};
    box-shadow: 0 0 0 3px rgba(22, 125, 141, 0.1);
  }

  svg {
    flex-shrink: 0;
  }
`;

const FormInput = styled.input`
  width: 100%;
  min-width: 0;
  height: 100%;
  border: none;
  outline: none;
  background: transparent;
  color: ${COLORS.navy};
  font-size: 11px;

  &::placeholder {
    color: #A3AFB5;
  }
`;

const FormSelect = styled.select`
  flex: 1;
  width: 100%;
  min-width: 0;
  height: 100%;
  border: none;
  outline: none;
  background: transparent;
  color: ${COLORS.navy};
  font-size: 11px;
  cursor: pointer;
`;

const FormTextarea = styled.textarea`
  width: 100%;
  min-height: 90px;
  resize: vertical;
  padding: 12px;
  border: 1px solid ${COLORS.border};
  border-radius: 8px;
  outline: none;
  background: white;
  color: ${COLORS.navy};
  font-family: inherit;
  font-size: 11px;
  line-height: 1.6;

  &::placeholder {
    color: #A3AFB5;
  }

  &:focus {
    border-color: ${COLORS.teal};
    box-shadow: 0 0 0 3px rgba(22, 125, 141, 0.1);
  }
`;

const ErrorText = styled.span`
  color: #C14E4E;
  font-size: 10px;
`;

const SuccessMessage = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 16px;
  margin-bottom: 18px;
  border-radius: 9px;
  background: #E5F4EC;
  color: #26845D;
  font-size: 12px;
  font-weight: 650;
`;

const ErrorMessage = styled.div`
  padding: 12px 15px;
  margin-bottom: 18px;
  border: 1px solid #F0CCCC;
  border-radius: 8px;
  background: #FBE9E9;
  color: #A33D3D;
  font-size: 12px;
`;

// -------------------- FORM ACTIONS --------------------

const FormActions = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 12px;
  padding: 8px 0;

  @media (max-width: 500px) {
    flex-direction: column-reverse;

    button {
      width: 100%;
      justify-content: center;
    }
  }
`;

const CancelButton = styled.button`
  padding: 12px 21px;
  border: 1px solid ${COLORS.border};
  border-radius: 8px;
  background: white;
  color: ${COLORS.muted};
  font-size: 11px;
  font-weight: 650;
  cursor: pointer;

  &:hover {
    background: ${COLORS.background};
  }
`;

const SubmitButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  padding: 12px 22px;
  border: none;
  border-radius: 8px;
  background: ${COLORS.teal};
  color: white;
  font-size: 11px;
  font-weight: 650;
  cursor: pointer;
  transition: 0.2s ease;

  &:hover {
    background: #126B79;
    transform: translateY(-1px);
  }

  &:disabled {
    opacity: 0.65;
    cursor: not-allowed;
  }
`;

// -------------------- FOOTER --------------------

const Footer = styled.footer`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 25px 2px 5px;
  color: ${COLORS.muted};
  font-size: 9px;

  span:last-child {
    display: flex;
    align-items: center;
    gap: 5px;
    color: ${COLORS.teal};
  }

  @media (max-width: 550px) {
    flex-direction: column;
    align-items: flex-start;
  }
`;
