
import styled from "styled-components";

export const PageContainer = styled.div`
  padding: 28px;
  background: #EEEEEE;
  min-height: calc(100vh - 76px);
  font-family: "Inter", sans-serif;

  @media (max-width: 768px) {
    padding: 16px;
  }
`;

export const PageHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
  margin-bottom: 25px;
  flex-wrap: wrap;

  h2 {
    color: #071B2B;
    font-size: 25px;
    margin: 0 0 6px;
  }

  p {
    color: #77858E;
    margin: 0;
    font-size: 14px;
  }
`;

export const PrimaryButton = styled.button`
  background: #167D8D;
  color: white;
  border: none;
  padding: 11px 18px;
  border-radius: 7px;
  cursor: pointer;
  font-weight: 600;

  &:hover {
    background: #116B78;
  }
`;

export const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 18px;
  margin-bottom: 25px;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;

export const StatCard = styled.div`
  background: white;
  padding: 20px;
  border: 1px solid #E2E8EA;
  border-radius: 10px;

  span {
    color: #77858E;
    font-size: 13px;
  }

  h3 {
    color: #071B2B;
    font-size: 27px;
    margin: 10px 0 0;
  }
`;

export const ContentCard = styled.div`
  background: white;
  border: 1px solid #E2E8EA;
  border-radius: 10px;
  padding: 20px;
  overflow-x: auto;
`;

export const FilterBar = styled.div`
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 20px;

  input, select {
    padding: 10px 12px;
    border: 1px solid #E2E8EA;
    border-radius: 7px;
    outline: none;
    color: #243746;
    background: white;
  }

  input {
    flex: 1;
    min-width: 180px;
  }

  input:focus, select:focus {
    border-color: #167D8D;
  }
`;

export const ContractTable = styled.table`
  width: 100%;
  min-width: 850px;
  border-collapse: collapse;

  th {
    background: #F5F8F9;
    color: #243746;
    text-align: left;
    padding: 14px;
    font-size: 13px;
  }

  td {
    padding: 14px;
    border-bottom: 1px solid #E2E8EA;
    color: #243746;
    font-size: 13px;
  }

  button {
    border: none;
    background: transparent;
    color: #167D8D;
    cursor: pointer;
    margin-right: 10px;
    font-weight: 600;
  }
`;

export const StatusBadge = styled.span`
  display: inline-block;
  padding: 5px 10px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  background: ${({ $status }) =>
    $status === "Active" ? "#E3F3F4" :
    $status === "Upcoming" ? "#FFF3D9" : "#FDE8E7"};
  color: ${({ $status }) =>
    $status === "Active" ? "#167D8D" :
    $status === "Upcoming" ? "#A36A00" : "#C0392B"};
`;

export const FormOverlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(7, 27, 43, 0.55);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 15px;
  z-index: 1000;
`;

export const FormCard = styled.div`
  background: white;
  width: 100%;
  max-width: 600px;
  max-height: 90vh;
  overflow-y: auto;
  padding: 25px;
  border-radius: 12px;

  h3 {
    color: #071B2B;
    margin: 0 0 20px;
  }
`;

export const FormGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 15px;

  @media (max-width: 550px) {
    grid-template-columns: 1fr;
  }
`;

export const FormField = styled.div`
  display: flex;
  flex-direction: column;
  gap: 7px;

  label {
    color: #243746;
    font-size: 13px;
    font-weight: 600;
  }

  input, select {
    padding: 11px;
    border: 1px solid #E2E8EA;
    border-radius: 7px;
    outline: none;
    width: 100%;
    box-sizing: border-box;
  }

  input:focus, select:focus {
    border-color: #167D8D;
  }
`;

export const FormActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 22px;
`;

export const SecondaryButton = styled.button`
  background: white;
  border: 1px solid #E2E8EA;
  color: #243746;
  padding: 10px 17px;
  border-radius: 7px;
  cursor: pointer;
`;
