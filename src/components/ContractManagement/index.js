
import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { useSearchParams } from "react-router-dom";
import {
  Plus,
  FileText,
  Pencil,
  Trash2,
  X,
  CheckCircle2,
  Clock,
  AlertCircle
} from "lucide-react";

import AppLayout, {
  PageHeading,
  StatsRow,
  PrimaryButton as AddButton
} from "../AppLayout";

import {
  PrimaryButton,
  ContentCard,
  FilterBar,
  ContractTable,
  StatusBadge,
  FormOverlay,
  FormCard,
  FormGrid,
  FormField,
  FormActions,
  SecondaryButton
} from "./styleComponents";
import {
  addNotification,
  notifyExpiringContracts
} from "../Notifications/notificationStore";

const ContractManagement = () => {
  const [vendors, setVendors] = useState([]);
  const [contracts, setContracts] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  // Opened from Vendor Directory with ?vendorId=... shows that vendor's contracts.
  const [searchParams, setSearchParams] = useSearchParams();
  const vendorIdFilter = searchParams.get("vendorId") || "";

  const emptyForm = {
    contractId: "",
    vendorId: "",
    contractType: "",
    startDate: "",
    endDate: "",
    contractValue: "",
    status: ""
  };

  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    const savedVendors = JSON.parse(
      localStorage.getItem("vendors") || "[]"
    );

    const savedContracts = JSON.parse(
      localStorage.getItem("contracts") || "[]"
    );

    setVendors(Array.isArray(savedVendors) ? savedVendors : []);
    setContracts(Array.isArray(savedContracts) ? savedContracts : []);
  }, []);


  const getStatus = (startDate, endDate) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const start = new Date(startDate);
    const end = new Date(endDate);

    if (
      Number.isNaN(start.getTime()) ||
      Number.isNaN(end.getTime())
    ) {
      return "Upcoming";
    }

    if (today < start) return "Upcoming";
    if (today > end) return "Expired";

    return "Active";
  };

  const saveContracts = (updatedContracts) => {
    setContracts(updatedContracts);
    localStorage.setItem(
      "contracts",
      JSON.stringify(updatedContracts)
    );
    notifyExpiringContracts();
  };

  // Current vendor name, so renamed vendors show their new name.
  const getVendorName = (contract) => {
    const vendor = vendors.find(
      (v) => String(v.id) === String(contract.vendorId)
    );

    return (
      vendor?.companyName ||
      vendor?.name ||
      contract.vendorName ||
      "Unknown Vendor"
    );
  };

  const filterVendor = vendors.find(
    (v) => String(v.id) === String(vendorIdFilter)
  );

  const openAddForm = () => {
    setEditingId(null);
    setForm({ ...emptyForm, vendorId: filterVendor ? filterVendor.id : "" });
    setShowForm(true);
  };

  const openEditForm = (contract) => {
    setEditingId(contract.id);

    setForm({
      contractId: contract.contractId || "",
      vendorId: contract.vendorId || "",
      contractType: contract.contractType || "",
      startDate: contract.startDate || "",
      endDate: contract.endDate || "",
      contractValue: contract.contractValue || "",
      status: contract.status || ""
    });

    setShowForm(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const vendor = vendors.find(
      (item) => String(item.id) === String(form.vendorId)
    );

    if (!vendor) {
      alert("Please select a valid vendor.");
      return;
    }

    if (new Date(form.endDate) < new Date(form.startDate)) {
      alert("End date cannot be before start date.");
      return;
    }

    const contractId = form.contractId.trim() || `CON-${Date.now()}`;

    const duplicate = contracts.some(
      (item) =>
        item.id !== editingId &&
        String(item.contractId || "").toLowerCase() === contractId.toLowerCase()
    );

    if (duplicate) {
      alert(`Contract ID "${contractId}" is already in use.`);
      return;
    }

    const existing = contracts.find((item) => item.id === editingId);

    const contract = {
      ...existing,
      id: editingId || `CON-${Date.now()}`,
      contractId,
      vendorId: form.vendorId,
      vendorName: vendor.name || vendor.companyName || "Unnamed Vendor",
      contractType: form.contractType,
      startDate: form.startDate,
      endDate: form.endDate,
      contractValue: Number(form.contractValue),
      status: getStatus(form.startDate, form.endDate),
      createdAt: existing?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    let updatedContracts;

    if (editingId) {
      updatedContracts = contracts.map((item) =>
        item.id === editingId ? contract : item
      );
    } else {
      updatedContracts = [...contracts, contract];
    }

    saveContracts(updatedContracts);

    if (!editingId) {
      addNotification({
        type: "contract",
        title: "New Contract Added",
        message: `${contract.contractId} with ${contract.vendorName} was added.`
      });
    }

    setShowForm(false);
    setForm(emptyForm);
    setEditingId(null);
  };

  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this contract?")) {
      return;
    }

    saveContracts(
      contracts.filter((item) => item.id !== id)
    );
  };

  const filteredContracts = contracts.filter((contract) => {
    const vendorName = getVendorName(contract);

    const matchesVendor =
      !vendorIdFilter ||
      String(contract.vendorId) === String(vendorIdFilter);

    const matchesSearch =
      (contract.contractId || "")
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      vendorName.toLowerCase().includes(search.toLowerCase());

    const status = getStatus(
      contract.startDate,
      contract.endDate
    );

    const matchesFilter =
      filter === "All" || status === filter;

    return matchesVendor && matchesSearch && matchesFilter;
  });

  const activeCount = contracts.filter(
    (c) => getStatus(c.startDate, c.endDate) === "Active"
  ).length;

  const upcomingCount = contracts.filter(
    (c) => getStatus(c.startDate, c.endDate) === "Upcoming"
  ).length;

  const expiredCount = contracts.filter(
    (c) => getStatus(c.startDate, c.endDate) === "Expired"
  ).length;

  return (
    <AppLayout
      title="Contract Management"
      breadcrumbs={["Vendor Management", "Contracts"]}
    >
        <>
          <PageHeading
            eyebrow="VENDOR MANAGEMENT"
            title="Contract Management"
            description="Manage vendor contracts and monitor expiry dates."
            actions={
              <AddButton type="button" onClick={openAddForm}>
                <Plus size={18} />
                Add Contract
              </AddButton>
            }
          />

          <StatsRow
            stats={[
              {
                title: "Total Contracts",
                value: contracts.length,
                description: "All recorded contracts",
                icon: FileText,
                color: "#167D8D",
                background: "#E3F3F4",
              },
              {
                title: "Active Contracts",
                value: activeCount,
                description: "Currently in effect",
                icon: CheckCircle2,
                color: "#26845D",
                background: "#E5F4EC",
              },
              {
                title: "Upcoming Contracts",
                value: upcomingCount,
                description: "Starting soon",
                icon: Clock,
                color: "#C28A32",
                background: "#FFF4DF",
              },
              {
                title: "Expired Contracts",
                value: expiredCount,
                description: "Past their end date",
                icon: AlertCircle,
                color: "#6377B8",
                background: "#ECEFFD",
              },
            ]}
          />

          {upcomingCount > 0 || expiredCount > 0 ? (
            <ContractAlert>
              <strong>Contract Alert:</strong> You have {upcomingCount} upcoming and {expiredCount} expired contract(s).
            </ContractAlert>
          ) : null}

          {vendorIdFilter && (
            <VendorFilterNote>
              Showing contracts for{" "}
              <strong>{filterVendor ? getVendorName({ vendorId: vendorIdFilter }) : "this vendor"}</strong>
              <button type="button" onClick={() => setSearchParams({})}>
                Show all contracts
              </button>
            </VendorFilterNote>
          )}

          <ContentCard>
            <FilterBar>
              <input
                type="text"
                placeholder="Search by contract ID or vendor..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              >
                <option value="All">All Status</option>
                <option value="Active">Active</option>
                <option value="Upcoming">Upcoming</option>
                <option value="Expired">Expired</option>
              </select>
            </FilterBar>

            <ContractTable>
              <thead>
                <tr>
                  <th>Contract ID</th>
                  <th>Vendor Name</th>
                  <th>Contract Type</th>
                  <th>Start Date</th>
                  <th>End Date</th>
                  <th>Contract Value</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredContracts.length > 0 ? (
                  filteredContracts.map((contract) => {
                    const vendorName = getVendorName(contract);

                    const status = getStatus(
                      contract.startDate,
                      contract.endDate
                    );

                    return (
                      <tr key={contract.id}>
                        <td>{contract.contractId}</td>
                        <td>{vendorName}</td>
                        <td>{contract.contractType}</td>
                        <td>{contract.startDate}</td>
                        <td>{contract.endDate}</td>
                        <td>
                          ₹{Number(contract.contractValue || 0).toLocaleString("en-IN")}
                        </td>
                        <td>
                          <StatusBadge $status={status}>
                            {status}
                          </StatusBadge>
                        </td>
                        <td>
                          <ActionButton
                            type="button"
                            onClick={() => openEditForm(contract)}
                            aria-label="Edit contract"
                          >
                            <Pencil size={15} />
                          </ActionButton>

                          <ActionButton
                            type="button"
                            onClick={() => handleDelete(contract.id)}
                            aria-label="Delete contract"
                          >
                            <Trash2 size={15} />
                          </ActionButton>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td
                      colSpan="8"
                      style={{ textAlign: "center", padding: "35px" }}
                    >
                      No contracts found. Click "Add Contract" to create one.
                    </td>
                  </tr>
                )}
              </tbody>
            </ContractTable>
          </ContentCard>
        </>

      {showForm && (
        <FormOverlay>
          <FormCard>
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center"
            }}>
              <h3>{editingId ? "Edit Contract" : "Add New Contract"}</h3>

              <button
                type="button"
                onClick={() => setShowForm(false)}
                style={{
                  border: "none",
                  background: "transparent",
                  cursor: "pointer"
                }}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <FormGrid>
                <FormField>
                  <label>Contract ID</label>
                  <input
                    type="text"
                    placeholder="Example: CON-1001"
                    value={form.contractId}
                    onChange={(e) =>
                      setForm({ ...form, contractId: e.target.value })
                    }
                  />
                </FormField>

                <FormField>
                  <label>Vendor Name *</label>
                  <select
                    required
                    value={form.vendorId}
                    onChange={(e) =>
                      setForm({ ...form, vendorId: e.target.value })
                    }
                  >
                    <option value="">Select Vendor</option>
                    {vendors.map((vendor) => (
                      <option key={vendor.id} value={vendor.id}>
                        {vendor.name || vendor.companyName}
                      </option>
                    ))}
                  </select>
                </FormField>

                <FormField>
                  <label>Contract Type *</label>
                  <select
                    required
                    value={form.contractType}
                    onChange={(e) =>
                      setForm({ ...form, contractType: e.target.value })
                    }
                  >
                    <option value="">Select Type</option>
                    <option value="Service Agreement">Service Agreement</option>
                    <option value="Supply Agreement">Supply Agreement</option>
                    <option value="Maintenance">Maintenance</option>
                    <option value="Consulting">Consulting</option>
                    <option value="Partnership">Partnership</option>
                  </select>
                </FormField>

                <FormField>
                  <label>Start Date *</label>
                  <input
                    type="date"
                    required
                    value={form.startDate}
                    onChange={(e) =>
                      setForm({ ...form, startDate: e.target.value })
                    }
                  />
                </FormField>

                <FormField>
                  <label>End Date *</label>
                  <input
                    type="date"
                    required
                    min={form.startDate || undefined}
                    value={form.endDate}
                    onChange={(e) =>
                      setForm({ ...form, endDate: e.target.value })
                    }
                  />
                </FormField>

                <FormField>
                  <label>Contract Value (₹) *</label>
                  <input
                    type="number"
                    min="0"
                    required
                    value={form.contractValue}
                    onChange={(e) =>
                      setForm({ ...form, contractValue: e.target.value })
                    }
                  />
                </FormField>
              </FormGrid>

              <FormActions>
                <SecondaryButton
                  type="button"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </SecondaryButton>

                <PrimaryButton type="submit">
                  {editingId ? "Update Contract" : "Save Contract"}
                </PrimaryButton>
              </FormActions>
            </form>
          </FormCard>
        </FormOverlay>
      )}
    </AppLayout>
  );
};

export default ContractManagement;

// Sidebar and header styles


const ContractAlert = styled.div`
  background: #FFF3D9;
  border: 1px solid #F2D69A;
  padding: 13px 16px;
  border-radius: 8px;
  margin-bottom: 18px;
  color: #805900;
  font-size: 14px;
`;

const VendorFilterNote = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  background: #E3F3F4;
  border: 1px solid #B9E4E8;
  padding: 11px 16px;
  border-radius: 8px;
  margin-bottom: 18px;
  color: #243746;
  font-size: 13px;

  button {
    margin-left: auto;
    border: none;
    background: transparent;
    color: #167D8D;
    font-family: inherit;
    font-size: 12px;
    font-weight: 700;
    cursor: pointer;
  }

  button:hover {
    text-decoration: underline;
  }
`;

const ActionButton = styled.button`
  border: 1px solid #E2E8EA;
  background: white;
  color: #167D8D;
  border-radius: 6px;
  padding: 7px;
  margin-right: 6px;
  cursor: pointer;

  &:hover {
    background: #EAF5F6;
  }
`;
