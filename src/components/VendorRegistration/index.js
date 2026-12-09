
import React, { useState } from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";

import {
  Building2,
  User,
  Mail,
  Phone,
  MapPin,
  Globe,
  CreditCard,
  FileText,
  BriefcaseBusiness,
  Save,
  ArrowLeft,
  CheckCircle2,
} from "lucide-react";

import AppLayout, { PageHeading as SharedPageHeading } from "../AppLayout";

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

  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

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

      const timestamp = new Date().toISOString();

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

        createdAt: timestamp,
        updatedAt: timestamp,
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

      // Notify other modules that the vendor list has changed.
      window.dispatchEvent(new Event("vendorsUpdated"));

      setSuccessMessage("Vendor registered successfully!");
      setFormData(initialFormData);
      setErrors({});
      setIsSubmitting(false);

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
    <AppLayout
      title="Vendor Registration"
      breadcrumbs={[
        "Vendor Management",
        "Vendor Registration",
      ]}
    >
      <RegistrationBody>

        {/* PAGE HEADING */}

        <SharedPageHeading
          eyebrow="VENDOR MANAGEMENT"
          title="Register New Vendor"
          description="Add a new business partner and maintain their information in your organization."
          actions={
            <BackButton
              type="button"
              onClick={() => navigate("/vendors")}
            >
              <ArrowLeft size={16} />
              Back to Directory
            </BackButton>
          }
        />

        {/* SUCCESS MESSAGE */}

        {successMessage && (
          <SuccessMessage>
            <CheckCircle2 size={19} />
            {successMessage}
          </SuccessMessage>
        )}

        {/* ERROR MESSAGE */}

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
      </RegistrationBody>
    </AppLayout>
  );
};

export default VendorRegistration;

// ======================================================
// STYLED COMPONENTS
// ======================================================

// -------------------- REGISTRATION BODY --------------------


const RegistrationBody = styled.div`
  width: 100%;
  max-width: none;
  min-width: 0;
  margin: 0;
  padding: 24px 20px 30px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 22px;

  > * {
    width: 100%;
    min-width: 0;
  }

  @media (min-width: 1400px) {
    padding: 28px 30px 35px;
  }

  @media (max-width: 900px) {
    padding: 22px 16px 28px;
  }

  @media (max-width: 600px) {
    padding: 18px 12px 24px;
    gap: 17px;
  }
`;


// -------------------- PAGE HEADING ACTION --------------------

const BackButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px 14px;
  border: 1px solid ${COLORS.border};
  border-radius: 8px;
  background: white;
  color: ${COLORS.teal};
  font-size: 11px;
  font-weight: 650;
  white-space: nowrap;
  cursor: pointer;
  transition: 0.2s ease;

  &:hover {
    background: #EAF5F5;
    border-color: ${COLORS.teal};
  }

  @media (max-width: 500px) {
    width: 100%;
  }
`;

// -------------------- FORM --------------------

const RegistrationForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 19px;
  width: 100%;
`;

const FormCard = styled.section`
  width: 100%;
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
  line-height: 1.5;
`;

// -------------------- FORM GRID --------------------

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

// -------------------- INPUT FIELDS --------------------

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
  font-family: inherit;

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
  font-family: inherit;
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

// -------------------- MESSAGES --------------------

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

  svg {
    flex-shrink: 0;
  }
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
  transition: 0.2s ease;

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

  &:hover:not(:disabled) {
    background: #126B79;
    transform: translateY(-1px);
  }

  &:disabled {
    opacity: 0.65;
    cursor: not-allowed;
  }
`;
