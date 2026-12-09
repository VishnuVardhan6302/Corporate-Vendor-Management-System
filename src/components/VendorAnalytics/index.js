
import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Building2, BarChart3, Star, TrendingUp } from "lucide-react";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell
} from "recharts";

import {
  ChartsGrid,
  ChartCard,
  TableCard,
  RatingBadge
} from "./styleComponents";

import AppLayout, {
  PageHeading,
  StatsRow,
  PrimaryButton
} from "../AppLayout";

const COLORS = ["#167D8D", "#F0B44D", "#E56B6F", "#6B7FA3"];

const VendorAnalytics = () => {
  const navigate = useNavigate();
  const [vendors, setVendors] = useState([]);

  // Opened from Vendor Directory with ?vendorId=... shows that vendor's details.
  const [searchParams, setSearchParams] = useSearchParams();
  const vendorIdFilter = searchParams.get("vendorId") || "";

  useEffect(() => {
    let savedVendors = [];

    try {
      savedVendors = JSON.parse(localStorage.getItem("vendors") || "[]");
    } catch {
      savedVendors = [];
    }

    setVendors(
      Array.isArray(savedVendors) ? savedVendors : []
    );
  }, []);


  // Convert vendor records into chart data.
  const performanceData = vendors.map((vendor) => {
    const rating = Number(vendor.rating) || 0;

    return {
      id: vendor.id || vendor.email,
      name: vendor.companyName || vendor.name || "Unnamed Vendor",
      rating,
      serviceQuality: Number(vendor.serviceQuality) || 0,
      deliveryEfficiency: Number(vendor.deliveryEfficiency) || 0,
      pricing: Number(vendor.pricing) || 0,
      reliability: Number(vendor.reliability) || 0
    };
  });

  const filterVendor = performanceData.find(
    (vendor) => String(vendor.id) === String(vendorIdFilter)
  );

  const tableData = filterVendor ? [filterVendor] : performanceData;

  const ratedVendors = performanceData.filter(
    (vendor) => vendor.rating > 0
  );

  const averageRating = ratedVendors.length
    ? (
        ratedVendors.reduce(
          (sum, vendor) => sum + vendor.rating,
          0
        ) / ratedVendors.length
      ).toFixed(1)
    : "0.0";

  const highPerformers = ratedVendors.filter(
    (vendor) => vendor.rating >= 4
  ).length;

  const ratingDistribution = [
    {
      name: "Excellent (4-5)",
      value: ratedVendors.filter(
        (v) => v.rating >= 4
      ).length
    },
    {
      name: "Good (3-3.9)",
      value: ratedVendors.filter(
        (v) => v.rating >= 3 && v.rating < 4
      ).length
    },
    {
      name: "Average (2-2.9)",
      value: ratedVendors.filter(
        (v) => v.rating >= 2 && v.rating < 3
      ).length
    },
    {
      name: "Low (Below 2)",
      value: ratedVendors.filter(
        (v) => v.rating < 2
      ).length
    }
  ].filter((item) => item.value > 0);

  return (
    <AppLayout
      title="Vendor Performance Analytics"
      breadcrumbs={["Vendor Management", "Performance Analytics"]}
    >
        <>
          <PageHeading
            eyebrow="VENDOR MANAGEMENT"
            title="Vendor Performance Analytics"
            description="Monitor and compare your registered vendor performance."
            actions={
              <PrimaryButton type="button" onClick={() => navigate("/vendor-profile")}>
                <Star size={18} />
                Rate a Vendor
              </PrimaryButton>
            }
          />

          <StatsRow
            stats={[
              {
                title: "Total Vendors",
                value: vendors.length,
                description: "All registered vendors",
                icon: Building2,
                color: "#167D8D",
                background: "#E3F3F4",
              },
              {
                title: "Vendors With Ratings",
                value: ratedVendors.length,
                description: "Vendors rated at least once",
                icon: Star,
                color: "#C28A32",
                background: "#FFF4DF",
              },
              {
                title: "Average Vendor Rating",
                value: `${averageRating} / 5`,
                description: "Across rated vendors",
                icon: BarChart3,
                color: "#6377B8",
                background: "#ECEFFD",
              },
              {
                title: "High Performing Vendors",
                value: highPerformers,
                description: "Rated 4 and above",
                icon: TrendingUp,
                color: "#26845D",
                background: "#E5F4EC",
              },
            ]}
          />

          <ChartsGrid>
            <ChartCard>
              <h3>Vendor Rating Comparison</h3>

              {ratedVendors.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={ratedVendors}>
                    <CartesianGrid strokeDasharray="3 3" />

                    <XAxis
                      dataKey="name"
                      interval={0}
                      angle={-15}
                      textAnchor="end"
                      height={75}
                    />

                    <YAxis domain={[0, 5]} />
                    <Tooltip />

                    <Bar
                      dataKey="rating"
                      name="Rating"
                      fill="#167D8D"
                      radius={[5, 5, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <EmptyChartMessage>
                  No vendor ratings available yet.
                </EmptyChartMessage>
              )}
            </ChartCard>

            <ChartCard>
              <h3>Vendor Rating Distribution</h3>

              {ratingDistribution.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={ratingDistribution}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={95}
                      label
                    >
                      {ratingDistribution.map((entry, index) => (
                        <Cell
                          key={entry.name}
                          fill={COLORS[index % COLORS.length]}
                        />
                      ))}
                    </Pie>

                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <EmptyChartMessage>
                  No rating distribution available yet.
                </EmptyChartMessage>
              )}
            </ChartCard>
          </ChartsGrid>

          <TableCard>
            <h3>Vendor Performance Details</h3>

            {filterVendor && (
              <FilterNote>
                Showing details for <strong>{filterVendor.name}</strong>
                <button type="button" onClick={() => setSearchParams({})}>
                  Show all vendors
                </button>
              </FilterNote>
            )}

            {tableData.length > 0 ? (
              <PerformanceTable>
                <thead>
                  <tr>
                    <th>Vendor Name</th>
                    <th>Service Quality</th>
                    <th>Delivery Efficiency</th>
                    <th>Pricing</th>
                    <th>Reliability</th>
                    <th>Overall Rating</th>
                  </tr>
                </thead>

                <tbody>
                  {tableData.map((vendor) => (
                    <tr key={vendor.id}>
                      <td>
                        <VendorLink
                          type="button"
                          onClick={() =>
                            navigate(`/vendor-profile/${encodeURIComponent(vendor.id)}`)
                          }
                        >
                          {vendor.name}
                        </VendorLink>
                      </td>
                      <td>{vendor.serviceQuality || "Not rated"}</td>
                      <td>{vendor.deliveryEfficiency || "Not rated"}</td>
                      <td>{vendor.pricing || "Not rated"}</td>
                      <td>{vendor.reliability || "Not rated"}</td>
                      <td>
                        <RatingBadge>
                          {vendor.rating
                            ? `${vendor.rating} / 5`
                            : "Not rated"}
                        </RatingBadge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </PerformanceTable>
            ) : (
              <EmptyTableMessage>
                No vendors registered yet. Register vendors to view analytics.
              </EmptyTableMessage>
            )}
          </TableCard>
        </>
    </AppLayout>
  );
};

export default VendorAnalytics;

// Sidebar and header styles


const EmptyChartMessage = styled.p`
  color: #77858E;
  font-size: 13px;
  padding: 20px;
`;

const PerformanceTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  min-width: 750px;

  th,
  td {
    padding: 14px 16px;
    text-align: left;
    border-bottom: 1px solid #E2E8EA;
    font-size: 13px;
  }

  th {
    color: #071B2B;
    background: #F6F8F9;
    font-weight: 600;
  }

  td {
    color: #243746;
  }
`;

const FilterNote = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  background: #E3F3F4;
  border: 1px solid #B9E4E8;
  padding: 11px 16px;
  border-radius: 8px;
  margin-bottom: 16px;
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

const VendorLink = styled.button`
  border: none;
  background: transparent;
  padding: 0;
  color: #167D8D;
  font-family: inherit;
  font-size: 13px;
  font-weight: 600;
  text-align: left;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
`;

const EmptyTableMessage = styled.p`
  color: #77858E;
  font-size: 13px;
  padding: 20px 0;
`;
