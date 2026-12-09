import React, {
  useEffect,
  useMemo,
  useRef,
  useState
} from "react";
import {
  Building2,
  FileText,
  FolderOpen,
  X,
  Search,
  Upload,
  Download,
  Eye,
  Trash2,
  File,
  FileImage,
  FileSpreadsheet,
  FileCheck
} from "lucide-react";

import {
  ContentCard,
  SectionHeader,
  SectionTitle,
  UploadButton,
  FormGrid,
  FormGroup,
  FormLabel,
  FormInput,
  FormSelect,
  SearchFilterRow,
  SearchBox,
  FilterSelect,
  TableWrapper,
  DocumentTable,
  DocumentName,
  FileIcon,
  StatusBadge,
  ActionGroup,
  IconButton,
  EmptyState,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalCloseButton,
  ModalActions,
  SecondaryButton,
  PreviewFrame,
  PreviewImage
} from "./styleComponents";

import AppLayout, {
  PageHeading,
  StatsRow,
  PrimaryButton as LayoutPrimaryButton
} from "../AppLayout";
import { useSearchParams } from "react-router-dom";
import { dataUrlToBlob, downloadBlob } from "../../utils/downloads";
import { addNotification } from "../Notifications/notificationStore";

const DOCUMENTS_KEY = "documents";
// Files are kept in the browser's storage, which holds about 5 MB in total.
const MAX_FILE_SIZE = 2 * 1024 * 1024;
const VENDORS_KEY = "vendors";

const readStorage = (key, fallback = []) => {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return Array.isArray(value) ? value : fallback;
  } catch {
    return fallback;
  }
};

const getFileIcon = (fileName = "") => {
  const extension = fileName.split(".").pop()?.toLowerCase();

  if (["png", "jpg", "jpeg", "gif", "webp"].includes(extension)) {
    return FileImage;
  }

  if (["xls", "xlsx", "csv"].includes(extension)) {
    return FileSpreadsheet;
  }

  if (["pdf", "doc", "docx"].includes(extension)) {
    return FileCheck;
  }

  return File;
};

const formatFileSize = (bytes = 0) => {
  if (!bytes) return "—";

  if (bytes < 1024) return `${bytes} B`;

  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }

  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

const Documents = () => {
  const fileInputRef = useRef(null);

  const [documents, setDocuments] = useState(() =>
    readStorage(DOCUMENTS_KEY)
  );

  const [vendors, setVendors] = useState(() =>
    readStorage(VENDORS_KEY)
  );

  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [searchParams] = useSearchParams();
  // Opened from Vendor Directory with ?vendorId=... shows that vendor's files.
  const [vendorFilter, setVendorFilter] = useState(
    () => searchParams.get("vendorId") || "All"
  );

  const [showUploadForm, setShowUploadForm] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewDocument, setPreviewDocument] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");

  const [formData, setFormData] = useState({
    documentName: "",
    vendorId: "",
    documentType: "General",
  });

  // Saves the list; returns false when the browser storage is full.
  const saveDocuments = (updatedDocuments) => {
    try {
      localStorage.setItem(DOCUMENTS_KEY, JSON.stringify(updatedDocuments));
    } catch {
      alert(
        "Browser storage is full. Delete some documents or upload a smaller file."
      );
      return false;
    }

    setDocuments(updatedDocuments);
    return true;
  };

  // PDFs and images are previewed from a temporary file URL.
  useEffect(() => {
    if (!previewDocument?.fileData) {
      setPreviewUrl("");
      return undefined;
    }

    let url = "";

    try {
      url = URL.createObjectURL(dataUrlToBlob(previewDocument.fileData));
    } catch {
      url = previewDocument.fileData;
    }

    setPreviewUrl(url);

    return () => {
      if (url.startsWith("blob:")) URL.revokeObjectURL(url);
    };
  }, [previewDocument]);

  useEffect(() => {
    const refreshVendors = () => {
      setVendors(readStorage(VENDORS_KEY));
    };

    window.addEventListener("storage", refreshVendors);

    return () => {
      window.removeEventListener("storage", refreshVendors);
    };
  }, []);

  const filteredDocuments = useMemo(() => {
    return documents.filter((document) => {
      const search = searchTerm.toLowerCase();

      const matchesSearch =
        (document.documentName || document.name || "")
          .toLowerCase()
          .includes(search) ||
        (document.vendorName || "")
          .toLowerCase()
          .includes(search) ||
        (document.documentType || document.type || "")
          .toLowerCase()
          .includes(search);

      const matchesType =
        typeFilter === "All" ||
        (document.documentType || document.type) === typeFilter;

      const matchesVendor =
        vendorFilter === "All" ||
        String(document.vendorId) === String(vendorFilter);

      return matchesSearch && matchesType && matchesVendor;
    });
  }, [documents, searchTerm, typeFilter, vendorFilter]);

  const totalDocuments = documents.length;

  const vendorDocuments = documents.filter(
    (document) => document.vendorId
  ).length;

  const generalDocuments = documents.filter(
    (document) =>
      !document.vendorId ||
      document.documentType === "General"
  ).length;



  const handleFormChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleFileSelect = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (file.size > MAX_FILE_SIZE) {
      alert("This file is larger than 2 MB. Please choose a smaller file.");
      event.target.value = "";
      setSelectedFile(null);
      return;
    }

    setSelectedFile(file);

    setFormData((previous) => ({
      ...previous,
      documentName:
        previous.documentName || file.name.replace(/\.[^/.]+$/, ""),
    }));
  };

  const handleUpload = (event) => {
    event.preventDefault();

    if (!selectedFile) {
      alert("Please select a document to upload.");
      return;
    }

    if (!formData.documentName.trim()) {
      alert("Please enter a document name.");
      return;
    }

    const vendor = vendors.find(
      (item) => String(item.id) === String(formData.vendorId)
    );

    const reader = new FileReader();

    reader.onload = () => {
      const newDocument = {
        id: `DOC-${Date.now()}`,
        documentName: formData.documentName.trim(),
        name: selectedFile.name,
        fileName: selectedFile.name,
        documentType: formData.documentType,
        type: formData.documentType,
        vendorId: formData.vendorId || "",
        vendorName: vendor
          ? vendor.vendorName || vendor.name || vendor.companyName || "Vendor"
          : "General",
        fileSize: selectedFile.size,
        fileType: selectedFile.type,
        fileData: reader.result,
        uploadedAt: new Date().toISOString(),
      };

      if (!saveDocuments([newDocument, ...documents])) return;

      addNotification({
        type: "document",
        title: "Document Uploaded",
        message: `${newDocument.documentName} was uploaded${
          vendor ? ` for ${newDocument.vendorName}` : ""
        }.`,
      });

      setSelectedFile(null);
      setFormData({
        documentName: "",
        vendorId: "",
        documentType: "General",
      });

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

      setShowUploadForm(false);
      alert("Document uploaded successfully.");
    };

    reader.onerror = () => {
      alert("Unable to read this file. Please try again.");
    };

    reader.readAsDataURL(selectedFile);
  };

  const handleDownload = (doc) => {
    if (!doc.fileData) {
      alert("The stored file data is not available for download.");
      return;
    }

    downloadBlob(
      dataUrlToBlob(doc.fileData),
      doc.fileName || doc.name || doc.documentName || "document"
    );
  };

  const handleDelete = (documentId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this document?"
    );

    if (!confirmed) return;

    saveDocuments(documents.filter((item) => item.id !== documentId));
  };

  const handlePreview = (document) => {
    setPreviewDocument(document);
  };

  const getPreviewContent = () => {
    if (!previewDocument?.fileData || !previewUrl) return null;

    const fileType = previewDocument.fileType || "";

    if (fileType.startsWith("image/")) {
      return (
        <PreviewImage
          src={previewUrl}
          alt={previewDocument.documentName}
        />
      );
    }

    if (fileType === "application/pdf") {
      return (
        <PreviewFrame
          title="Document preview"
          src={previewUrl}
        />
      );
    }

    return (
      <EmptyState>
        <File size={40} />
        <h3>Preview not available</h3>
        <p>
          This file type cannot be previewed here. Please download the
          document to view it.
        </p>
      </EmptyState>
    );
  };

  const formatDate = (dateValue) => {
    if (!dateValue) return "—";

    const date = new Date(dateValue);

    if (Number.isNaN(date.getTime())) return "—";

    return date.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <AppLayout
      title="Document Management"
      breadcrumbs={["Vendor Management", "Documents"]}
    >
        <PageHeading
          eyebrow="VENDOR MANAGEMENT"
          title="Document Management"
          description="Manage and organize your vendor documents in one secure library."
          actions={
            <LayoutPrimaryButton
              type="button"
              onClick={() => {
                // Pre-select the vendor currently being filtered on.
                setFormData((previous) => ({
                  ...previous,
                  vendorId: vendorFilter !== "All" ? vendorFilter : previous.vendorId,
                }));
                setShowUploadForm(true);
              }}
            >
              <Upload size={18} />
              Upload Document
            </LayoutPrimaryButton>
          }
        />

        <StatsRow
          stats={[
            {
              title: "Total Documents",
              value: totalDocuments,
              description: "All uploaded files",
              icon: FolderOpen,
              color: "#167D8D",
              background: "#E3F3F4",
            },
            {
              title: "Vendor Documents",
              value: vendorDocuments,
              description: "Linked to a vendor",
              icon: Building2,
              color: "#26845D",
              background: "#E5F4EC",
            },
            {
              title: "General Documents",
              value: generalDocuments,
              description: "Not linked to a vendor",
              icon: FileText,
              color: "#6377B8",
              background: "#ECEFFD",
            },
          ]}
        />

        <ContentCard>
          <SectionHeader>
            <SectionTitle>Document Library</SectionTitle>
          </SectionHeader>

          <SearchFilterRow>
            <SearchBox>
              <Search size={17} />

              <input
                type="text"
                placeholder="Search documents or vendors..."
                value={searchTerm}
                onChange={(event) =>
                  setSearchTerm(event.target.value)
                }
              />
            </SearchBox>

            <FilterSelect
              value={typeFilter}
              onChange={(event) => setTypeFilter(event.target.value)}
            >
              <option value="All">All Types</option>
              <option value="General">General</option>
              <option value="Contract">Contract</option>
              <option value="Agreement">Agreement</option>
              <option value="Invoice">Invoice</option>
              <option value="Compliance">Compliance</option>
              <option value="Other">Other</option>
            </FilterSelect>

            <FilterSelect
              value={vendorFilter}
              onChange={(event) => setVendorFilter(event.target.value)}
            >
              <option value="All">All Vendors</option>

              {vendors.map((vendor) => (
                <option
                  key={vendor.id}
                  value={vendor.id}
                >
                  {vendor.vendorName ||
                    vendor.name ||
                    vendor.companyName ||
                    "Vendor"}
                </option>
              ))}
            </FilterSelect>
          </SearchFilterRow>

          <TableWrapper>
            <DocumentTable>
              <thead>
                <tr>
                  <th>Document</th>
                  <th>Vendor</th>
                  <th>Type</th>
                  <th>File Size</th>
                  <th>Uploaded Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredDocuments.map((document) => {
                  const Icon = getFileIcon(
                    document.fileName || document.name || ""
                  );

                  return (
                    <tr key={document.id}>
                      <td>
                        <DocumentName>
                          <FileIcon>
                            <Icon size={17} />
                          </FileIcon>

                          <span>
                            {document.documentName ||
                              document.name ||
                              "Untitled Document"}
                          </span>
                        </DocumentName>
                      </td>

                      <td>{document.vendorName || "General"}</td>

                      <td>
                        {document.documentType ||
                          document.type ||
                          "General"}
                      </td>

                      <td>{formatFileSize(document.fileSize)}</td>

                      <td>
                        {formatDate(document.uploadedAt)}
                      </td>

                      <td>
                        <StatusBadge>Available</StatusBadge>
                      </td>

                      <td>
                        <ActionGroup>
                          <IconButton
                            title="Preview"
                            onClick={() => handlePreview(document)}
                          >
                            <Eye size={15} />
                          </IconButton>

                          <IconButton
                            title="Download"
                            onClick={() => handleDownload(document)}
                          >
                            <Download size={15} />
                          </IconButton>

                          <IconButton
                            title="Delete"
                            onClick={() => handleDelete(document.id)}
                          >
                            <Trash2 size={15} />
                          </IconButton>
                        </ActionGroup>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </DocumentTable>

            {filteredDocuments.length === 0 && (
              <EmptyState>
                <FolderOpen size={42} />

                <h3>No documents found</h3>

                <p>
                  Upload a document or change your search and filter
                  options.
                </p>
              </EmptyState>
            )}
          </TableWrapper>
        </ContentCard>

      {showUploadForm && (
        <ModalOverlay
          onClick={() => setShowUploadForm(false)}
        >
          <ModalContent onClick={(event) => event.stopPropagation()}>
            <ModalHeader>
              <h3>Upload Document</h3>

              <ModalCloseButton
                onClick={() => setShowUploadForm(false)}
                aria-label="Close upload form"
              >
                <X size={21} />
              </ModalCloseButton>
            </ModalHeader>

            <form onSubmit={handleUpload}>
              <FormGrid>
                <FormGroup>
                  <FormLabel>Document Name</FormLabel>

                  <FormInput
                    type="text"
                    name="documentName"
                    placeholder="Enter document name"
                    value={formData.documentName}
                    onChange={handleFormChange}
                    required
                  />
                </FormGroup>

                <FormGroup>
                  <FormLabel>Document Type</FormLabel>

                  <FormSelect
                    name="documentType"
                    value={formData.documentType}
                    onChange={handleFormChange}
                  >
                    <option value="General">General</option>
                    <option value="Contract">Contract</option>
                    <option value="Agreement">Agreement</option>
                    <option value="Invoice">Invoice</option>
                    <option value="Compliance">Compliance</option>
                    <option value="Other">Other</option>
                  </FormSelect>
                </FormGroup>

                <FormGroup>
                  <FormLabel>Vendor</FormLabel>

                  <FormSelect
                    name="vendorId"
                    value={formData.vendorId}
                    onChange={handleFormChange}
                  >
                    <option value="">General Document</option>

                    {vendors.map((vendor) => (
                      <option
                        key={vendor.id}
                        value={vendor.id}
                      >
                        {vendor.vendorName ||
                          vendor.name ||
                          vendor.companyName ||
                          "Vendor"}
                      </option>
                    ))}
                  </FormSelect>
                </FormGroup>

                <FormGroup>
                  <FormLabel>Select File</FormLabel>

                  <FormInput
                    ref={fileInputRef}
                    type="file"
                    onChange={handleFileSelect}
                    required
                  />
                </FormGroup>
              </FormGrid>

              {selectedFile && (
                <p style={{ fontSize: "13px", color: "#52636d" }}>
                  Selected: {selectedFile.name} (
                  {formatFileSize(selectedFile.size)})
                </p>
              )}

              <ModalActions>
                <SecondaryButton
                  type="button"
                  onClick={() => setShowUploadForm(false)}
                >
                  Cancel
                </SecondaryButton>

                <UploadButton type="submit">
                  <Upload size={15} />
                  Upload
                </UploadButton>
              </ModalActions>
            </form>
          </ModalContent>
        </ModalOverlay>
      )}

      {previewDocument && (
        <ModalOverlay
          onClick={() => setPreviewDocument(null)}
        >
          <ModalContent onClick={(event) => event.stopPropagation()}>
            <ModalHeader>
              <h3>
                {previewDocument.documentName ||
                  previewDocument.name ||
                  "Document Preview"}
              </h3>

              <ModalCloseButton
                onClick={() => setPreviewDocument(null)}
                aria-label="Close preview"
              >
                <X size={21} />
              </ModalCloseButton>
            </ModalHeader>

            {getPreviewContent()}

            <ModalActions>
              <SecondaryButton
                onClick={() => setPreviewDocument(null)}
              >
                Close
              </SecondaryButton>

              <UploadButton
                onClick={() => handleDownload(previewDocument)}
              >
                <Download size={15} />
                Download
              </UploadButton>
            </ModalActions>
          </ModalContent>
        </ModalOverlay>
      )}
    </AppLayout>
  );
};

export default Documents;