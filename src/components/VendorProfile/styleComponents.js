
import styled from "styled-components";

export const ProfileContainer = styled.div`
  padding: 28px;
  background: #EEEEEE;
  min-height: calc(100vh - 76px);
  font-family: "Inter", sans-serif;

  @media (max-width: 768px) {
    padding: 18px;
  }
`;

export const PageHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 15px;
  margin-bottom: 25px;

  h1 {
    font-size: clamp(26px, 3vw, 36px);
    color: #071B2B;
    margin: 0 0 8px;
    letter-spacing: -0.6px;
  }

  p {
    color: #52636D;
    font-size: 14px;
    margin: 0;
  }
`;

export const EditButton = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 11px 18px;
  background: #167D8D;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  font-family: inherit;

  &:hover {
    background: #116B78;
  }
`;

export const ProfileCard = styled.div`
  background: #FFFFFF;
  border: 1px solid #E2E8EA;
  border-radius: 12px;
  padding: 24px;
  margin-bottom: 22px;
`;

export const ProfileTop = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
  flex-wrap: wrap;
`;

export const CompanyLogo = styled.div`
  width: 75px;
  height: 75px;
  border-radius: 12px;
  background: #E3F3F4;
  color: #167D8D;
  display: grid;
  place-items: center;
  font-size: 27px;
  font-weight: 700;
`;

export const CompanyInfo = styled.div`
  flex: 1;

  h2 {
    color: #071B2B;
    font-size: 21px;
    margin-bottom: 8px;
  }

  p {
    color: #77858E;
    font-size: 13px;
    margin: 5px 0;
  }
`;

export const StatusBadge = styled.span`
  background: #E3F3F4;
  color: #167D8D;
  padding: 7px 14px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
`;

export const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
  margin-bottom: 22px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

export const StatCard = styled.div`
  background: #FFFFFF;
  padding: 22px;
  border: 1px solid #E2E8EA;
  border-radius: 12px;

  span {
    color: #77858E;
    font-size: 13px;
  }

  h2 {
    color: #071B2B;
    font-size: 25px;
    margin-top: 12px;
  }
`;

export const SectionGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 25px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

export const SectionTitle = styled.h3`
  color: #071B2B;
  font-size: 16px;
  margin-bottom: 18px;
  display: flex;
  align-items: center;
  gap: 9px;
`;

export const DetailRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 15px;
  padding: 14px 0;
  border-bottom: 1px solid #E2E8EA;

  &:last-child {
    border-bottom: none;
  }

  span {
    color: #77858E;
    font-size: 13px;
  }

  strong {
    color: #243746;
    font-size: 13px;
    text-align: right;
    overflow-wrap: anywhere;
  }
`;

export const Rating = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  color: #E5A323;
  margin-top: 10px;

  span {
    color: #77858E;
    font-size: 12px;
  }
`;

export const Tabs = styled.div`
  display: flex;
  gap: 25px;
  border-bottom: 1px solid #E2E8EA;
  margin-bottom: 22px;
  overflow-x: auto;
`;

export const TabButton = styled.button`
  background: transparent;
  border: none;
  border-bottom: 3px solid
    ${({ $active }) => ($active ? "#167D8D" : "transparent")};
  color: ${({ $active }) => ($active ? "#167D8D" : "#77858E")};
  padding: 12px 3px;
  white-space: nowrap;
  font-weight: 600;
  cursor: pointer;
`;

export const TableWrapper = styled.div`
  width: 100%;
  overflow-x: auto;
`;

export const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  min-width: 600px;

  th,
  td {
    text-align: left;
    padding: 14px;
    border-bottom: 1px solid #E2E8EA;
    font-size: 13px;
  }

  th {
    color: #77858E;
    font-weight: 600;
    background: #F5F8F9;
  }

  td {
    color: #243746;
  }
`;

// Colours match the status cards used in Vendor Directory.
const statusColors = {
  active: ["#26845D", "#E5F4EC"],
  approved: ["#167D8D", "#E3F3F4"],
  pending: ["#C28A32", "#FFF4DF"],
  upcoming: ["#6377B8", "#ECEFFD"],
  inactive: ["#6377B8", "#ECEFFD"],
  expired: ["#C2453D", "#FDECEA"],
};

const statusColor = (status, index) =>
  (statusColors[String(status || "").toLowerCase()] || statusColors.pending)[
    index
  ];

export const StatusText = styled.span`
  color: ${({ $status }) => statusColor($status, 0)};
  background: ${({ $status }) => statusColor($status, 1)};
  padding: 6px 10px;
  border-radius: 15px;
  font-size: 11px;
  font-weight: 600;
  white-space: nowrap;
`;

export const DocumentItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
  padding: 15px 0;
  border-bottom: 1px solid #E2E8EA;

  &:last-child {
    border-bottom: none;
  }
`;

export const DocumentInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;

  h4 {
    color: #243746;
    font-size: 13px;
    margin-bottom: 5px;
  }

  p {
    color: #77858E;
    font-size: 11px;
  }

  svg {
    color: #167D8D;
  }
`;

export const ViewButton = styled.button`
  display: flex;
  align-items: center;
  gap: 6px;
  border: 1px solid #E2E8EA;
  background: white;
  color: #167D8D;
  padding: 7px 12px;
  border-radius: 6px;
  cursor: pointer;

  &:hover {
    background: #E3F3F4;
  }
`;

export const EmptyMessage = styled.p`
  color: #77858E;
  font-size: 13px;
  padding: 20px 0;
`;

export const FormGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

export const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  grid-column: ${({ $wide }) => ($wide ? "1 / -1" : "auto")};

  label {
    color: #243746;
    font-size: 13px;
    font-weight: 600;
  }

  input,
  select,
  textarea {
    width: 100%;
    box-sizing: border-box;
    padding: 11px 12px;
    border: 1px solid ${({ $error }) => ($error ? "#D9534F" : "#E2E8EA")};
    border-radius: 7px;
    outline: none;
    font-size: 13px;
    font-family: inherit;

    &:focus {
      border-color: #167D8D;
    }
  }

  textarea {
    min-height: 85px;
    resize: vertical;
  }

  small {
    color: #C2453D;
    font-size: 12px;
  }
`;

export const FormActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 22px;
`;

export const PrimaryButton = styled.button`
  background: #167D8D;
  color: white;
  border: none;
  border-radius: 7px;
  padding: 10px 17px;
  cursor: pointer;

  &:hover {
    background: #116B78;
  }
`;

export const SecondaryButton = styled.button`
  background: white;
  color: #52636D;
  border: 1px solid #E2E8EA;
  border-radius: 7px;
  padding: 10px 17px;
  cursor: pointer;
`;

// ---------------- VENDOR PROFILE LIST (new) ----------------

export const GhostButton = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 11px 14px;
  border: none;
  border-radius: 8px;
  background: transparent;
  color: #344B59;
  font-weight: 600;
  font-family: inherit;
  cursor: pointer;

  &:hover:not(:disabled) {
    background: rgba(22, 125, 141, 0.08);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

export const BackButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 16px;
  padding: 0;
  border: 0;
  background: transparent;
  color: #167D8D;
  font-family: inherit;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
`;

export const Toolbar = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  margin-bottom: 22px;
`;

export const SearchBox = styled.label`
  flex: 1;
  min-width: 220px;
  height: 44px;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 14px;
  background: white;
  border: 1px solid #E2E8EA;
  border-radius: 8px;
  color: #82939B;
  cursor: text;

  &:focus-within {
    border-color: #167D8D;
  }

  input {
    flex: 1;
    min-width: 0;
    border: 0;
    outline: none;
    background: transparent;
    color: #243746;
    font-family: inherit;
    font-size: 13px;
  }

  button {
    display: grid;
    place-items: center;
    border: 0;
    background: transparent;
    color: #82939B;
    cursor: pointer;
  }
`;

export const ToolButton = styled.button`
  height: 44px;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 15px;
  border-radius: 8px;
  border: 1px solid ${({ $active }) => ($active ? "#167D8D" : "#E2E8EA")};
  background: ${({ $active }) => ($active ? "#E3F3F4" : "white")};
  color: #071B2B;
  font-family: inherit;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;

  small {
    min-width: 18px;
    height: 18px;
    border-radius: 9px;
    display: grid;
    place-items: center;
    background: #167D8D;
    color: white;
    font-size: 11px;
  }
`;

export const SortBox = styled.label`
  height: 44px;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 10px 0 14px;
  background: white;
  border: 1px solid #E2E8EA;
  border-radius: 8px;

  span {
    color: #77858E;
    font-size: 13px;
  }

  select {
    border: 0;
    outline: none;
    background: transparent;
    color: #071B2B;
    font-family: inherit;
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
  }
`;

export const ViewToggle = styled.div`
  height: 44px;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px;
  background: #E6EBEC;
  border: 1px solid #E2E8EA;
  border-radius: 8px;
`;

export const ViewOption = styled.button`
  width: 40px;
  height: 34px;
  display: grid;
  place-items: center;
  border: 0;
  border-radius: 6px;
  background: ${({ $active }) => ($active ? "white" : "transparent")};
  color: ${({ $active }) => ($active ? "#071B2B" : "#7D8C93")};
  box-shadow: ${({ $active }) =>
    $active ? "0 1px 3px rgba(7, 27, 43, 0.12)" : "none"};
  cursor: pointer;
`;

export const FilterPanel = styled.div`
  display: flex;
  align-items: flex-end;
  gap: 14px;
  flex-wrap: wrap;
  margin: -8px 0 22px;
`;

export const EmptyPanel = styled.div`
  padding: 60px 24px;
  border: 1px dashed #C9D3D6;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.45);
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;

  h3 {
    margin: 20px 0 10px;
    color: #071B2B;
    font-size: 18px;
  }

  p {
    max-width: 440px;
    margin: 0 0 22px;
    color: #77858E;
    font-size: 14px;
    line-height: 1.6;
  }
`;

export const EmptyIcon = styled.div`
  width: 60px;
  height: 60px;
  border-radius: 14px;
  display: grid;
  place-items: center;
  background: #E1ECEC;
  color: #167D8D;
`;

export const VendorGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
  gap: 18px;
`;

// Clickable version of ProfileCard for the vendor list.
export const VendorCard = styled(ProfileCard).attrs({ as: "button" })`
  width: 100%;
  margin: 0;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  font-family: inherit;
  text-align: left;
  cursor: pointer;
  transition: box-shadow 0.2s, transform 0.2s, border-color 0.2s;

  &:hover,
  &:focus-visible {
    border-color: #A9D4D9;
    box-shadow: 0 10px 24px rgba(7, 27, 43, 0.08);
    transform: translateY(-2px);
    outline: none;
  }
`;

export const CardTop = styled.div`
  width: 100%;
  display: flex;
  align-items: flex-start;
  gap: 12px;

  && ${CompanyLogo} {
    flex: 0 0 44px;
    width: 44px;
    height: 44px;
    font-size: 18px;
  }

  div {
    flex: 1;
    min-width: 0;
  }

  h4 {
    margin: 0 0 4px;
    color: #071B2B;
    font-size: 15px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  p {
    margin: 0;
    color: #77858E;
    font-size: 12px;
  }
`;

export const InfoLine = styled.span`
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  min-width: 0;
  color: #52636D;
  font-size: 13px;

  svg {
    flex-shrink: 0;
    color: #8A989F;
  }

  em {
    font-style: normal;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
`;

export const CardFooter = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding-top: 14px;
  border-top: 1px solid #E2E8EA;
  color: #77858E;
  font-size: 12px;

  ${Rating} {
    margin: 0;
  }

  b {
    display: flex;
    align-items: center;
    color: #167D8D;
    font-size: 13px;
  }
`;

export const ClickableRow = styled.tr`
  cursor: pointer;

  &:hover,
  &:focus-visible {
    background: #F7FBFB;
    outline: none;
  }
`;

export const MeterTrack = styled.div`
  height: 6px;
  margin-top: -6px;
  margin-bottom: 4px;
  border-radius: 3px;
  background: #E8EEEF;
  overflow: hidden;

  &::after {
    content: "";
    display: block;
    height: 100%;
    width: ${({ $value }) => Math.max(0, Math.min(100, $value))}%;
    background: #167D8D;
  }
`;

export const Toast = styled.div`
  position: fixed;
  right: 24px;
  bottom: 24px;
  z-index: 2000;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 13px 18px;
  border-radius: 10px;
  background: #071B2B;
  color: white;
  font-size: 13px;
  font-weight: 600;
  box-shadow: 0 12px 30px rgba(7, 27, 43, 0.25);
`;
