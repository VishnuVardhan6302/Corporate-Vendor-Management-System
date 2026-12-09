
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
  margin-bottom: 25px;
  flex-wrap: wrap;
  gap: 12px;

  h2 {
    color: #071B2B;
    font-size: 25px;
    margin: 0 0 6px;
  }

  p {
    color: #77858E;
    font-size: 14px;
    margin: 0;
  }
`;

export const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 18px;
  margin-bottom: 22px;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;

export const StatCard = styled.div`
  background: white;
  border: 1px solid #E2E8EA;
  border-radius: 10px;
  padding: 20px;

  span {
    color: #77858E;
    font-size: 13px;
  }

  h3 {
    color: #071B2B;
    font-size: 26px;
    margin: 10px 0 0;
  }
`;

export const ChartsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

export const ChartCard = styled.div`
  background: white;
  padding: 22px;
  border: 1px solid #E2E8EA;
  border-radius: 10px;
  min-width: 0;

  h3 {
    color: #071B2B;
    font-size: 16px;
    margin: 0 0 20px;
  }
`;

export const TableCard = styled.div`
  background: white;
  padding: 22px;
  border: 1px solid #E2E8EA;
  border-radius: 10px;
  margin-top: 20px;
  overflow-x: auto;

  h3 {
    color: #071B2B;
    margin: 0 0 18px;
  }

  table {
    width: 100%;
    min-width: 650px;
    border-collapse: collapse;
  }

  th {
    background: #F5F8F9;
    color: #243746;
    text-align: left;
    padding: 13px;
    font-size: 13px;
  }

  td {
    padding: 13px;
    border-bottom: 1px solid #E2E8EA;
    color: #243746;
    font-size: 13px;
  }
`;

export const RatingBadge = styled.span`
  background: #E3F3F4;
  color: #167D8D;
  padding: 5px 10px;
  border-radius: 20px;
  font-weight: 600;
  font-size: 12px;
`;
