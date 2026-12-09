import styled from "styled-components";

export const PageWrapper = styled.div`
  display: flex;
  min-height: 100vh;
  background: #eeeeee;
  font-family: "Inter", sans-serif;
`;

export const Sidebar = styled.aside`
  width: 270px;
  min-width: 270px;
  background: #071b2b;
  color: #ffffff;
  display: flex;
  flex-direction: column;
  padding: 25px 18px;
  position: fixed;
  top: 0;
  bottom: 0;
  left: 0;
  z-index: 100;
  transition: transform 0.3s ease;

  @media (max-width: 1050px) {
    transform: ${({ $open }) =>
      $open ? "translateX(0)" : "translateX(-100%)"};
  }
`;

export const Brand = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 5px 8px 30px;
`;

export const BrandIcon = styled.div`
  width: 43px;
  height: 43px;
  border-radius: 12px;
  background: #167d8d;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
`;

export const BrandText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const BrandName = styled.h2`
  margin: 0;
  font-size: 19px;
  font-weight: 700;
  color: #ffffff;
`;

export const BrandSubtitle = styled.span`
  font-size: 9px;
  letter-spacing: 1.5px;
  color: #b9e4e8;
`;

export const SidebarCloseButton = styled.button`
  display: none;
  background: transparent;
  color: white;
  border: none;
  cursor: pointer;

  @media (max-width: 1050px) {
    display: flex;
    margin-left: auto;
  }
`;

export const NavSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 7px;
  flex: 1;
`;

export const NavButton = styled.button`
  width: 100%;
  border: none;
  background: ${({ $active }) =>
    $active ? "rgba(22, 125, 141, 0.22)" : "transparent"};
  color: ${({ $active }) => ($active ? "#ffffff" : "#b8c7d1")};
  border-radius: 9px;
  padding: 12px 13px;
  display: flex;
  align-items: center;
  gap: 13px;
  font-size: 14px;
  text-align: left;
  cursor: pointer;
  position: relative;
  transition: 0.2s ease;

  &:hover {
    background: rgba(22, 125, 141, 0.2);
    color: #ffffff;
  }
`;

export const ActiveIndicator = styled.span`
  position: absolute;
  left: 0;
  top: 8px;
  bottom: 8px;
  width: 3px;
  border-radius: 5px;
  background: #b9e4e8;
`;

export const SidebarBottom = styled.div`
  margin-top: auto;
  padding-top: 20px;
`;

export const HelpCard = styled.div`
  background: rgba(185, 228, 232, 0.09);
  border: 1px solid rgba(185, 228, 232, 0.15);
  border-radius: 12px;
  padding: 15px;
  margin-bottom: 18px;
`;

export const HelpIcon = styled.div`
  width: 32px;
  height: 32px;
  border-radius: 9px;
  background: rgba(22, 125, 141, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #b9e4e8;
  margin-bottom: 10px;
`;

export const HelpTitle = styled.h4`
  margin: 0 0 6px;
  font-size: 13px;
  color: #ffffff;
`;

export const HelpText = styled.p`
  margin: 0;
  color: #aabac5;
  font-size: 11px;
  line-height: 1.6;
`;

export const LogoutButton = styled.button`
  width: 100%;
  border: none;
  background: transparent;
  color: #b8c7d1;
  padding: 12px;
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  font-size: 14px;
  border-radius: 9px;

  &:hover {
    background: rgba(255, 255, 255, 0.08);
    color: #ffffff;
  }
`;

export const MainContent = styled.main`
  margin-left: 270px;
  width: calc(100% - 270px);
  min-height: 100vh;
  padding: 30px;

  @media (max-width: 1050px) {
    margin-left: 0;
    width: 100%;
    padding: 22px;
  }

  @media (max-width: 600px) {
    padding: 16px;
  }
`;

export const TopBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
  margin-bottom: 28px;
`;

export const TopBarLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
`;

export const MenuButton = styled.button`
  display: none;
  background: #ffffff;
  color: #071b2b;
  border: 1px solid #e2e8ea;
  border-radius: 9px;
  width: 42px;
  height: 42px;
  align-items: center;
  justify-content: center;
  cursor: pointer;

  @media (max-width: 1050px) {
    display: flex;
  }
`;

export const PageTitle = styled.h1`
  margin: 0;
  font-size: 25px;
  color: #071b2b;
  font-weight: 700;

  @media (max-width: 600px) {
    font-size: 21px;
  }
`;

export const PageSubtitle = styled.p`
  margin: 6px 0 0;
  font-size: 13px;
  color: #77858e;
`;

export const UserBadge = styled.div`
  width: 42px;
  height: 42px;
  border-radius: 50%;
  background: #167d8d;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
`;

export const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
  margin-bottom: 25px;

  @media (max-width: 800px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 500px) {
    grid-template-columns: 1fr;
  }
`;

export const StatCard = styled.div`
  background: #ffffff;
  padding: 20px;
  border: 1px solid #e2e8ea;
  border-radius: 13px;
`;

export const StatLabel = styled.p`
  margin: 0 0 10px;
  color: #77858e;
  font-size: 13px;
`;

export const StatValue = styled.h2`
  margin: 0;
  color: #071b2b;
  font-size: 27px;
`;

export const ContentCard = styled.section`
  background: #ffffff;
  border: 1px solid #e2e8ea;
  border-radius: 13px;
  padding: 22px;
  margin-bottom: 22px;

  @media (max-width: 600px) {
    padding: 16px;
  }
`;

export const SectionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
  flex-wrap: wrap;
  margin-bottom: 20px;
`;

export const SectionTitle = styled.h3`
  margin: 0;
  color: #071b2b;
  font-size: 17px;
`;

export const UploadButton = styled.button`
  background: #167d8d;
  color: #ffffff;
  border: none;
  padding: 11px 16px;
  border-radius: 8px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  cursor: pointer;
  font-size: 13px;
  font-weight: 600;

  &:hover {
    background: #116675;
  }
`;

export const HiddenInput = styled.input`
  display: none;
`;

export const FormGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 15px;
  margin-bottom: 18px;

  @media (max-width: 650px) {
    grid-template-columns: 1fr;
  }
`;

export const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 7px;
`;

export const FormLabel = styled.label`
  color: #243746;
  font-size: 12px;
  font-weight: 600;
`;

export const FormInput = styled.input`
  width: 100%;
  box-sizing: border-box;
  border: 1px solid #e2e8ea;
  border-radius: 8px;
  padding: 11px 12px;
  font-size: 13px;
  outline: none;
  color: #243746;
  background: #ffffff;

  &:focus {
    border-color: #167d8d;
  }
`;

export const FormSelect = styled.select`
  width: 100%;
  box-sizing: border-box;
  border: 1px solid #e2e8ea;
  border-radius: 8px;
  padding: 11px 12px;
  font-size: 13px;
  outline: none;
  color: #243746;
  background: #ffffff;

  &:focus {
    border-color: #167d8d;
  }
`;

export const SearchFilterRow = styled.div`
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 18px;
`;

export const SearchBox = styled.div`
  flex: 1;
  min-width: 200px;
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 0 12px;
  border: 1px solid #e2e8ea;
  border-radius: 8px;
  color: #77858e;

  input {
    border: none;
    outline: none;
    padding: 11px 0;
    width: 100%;
    font-size: 13px;
    background: transparent;
  }
`;

export const FilterSelect = styled.select`
  min-width: 150px;
  border: 1px solid #e2e8ea;
  border-radius: 8px;
  padding: 10px 12px;
  background: #ffffff;
  color: #243746;
  font-size: 13px;
  outline: none;
`;

export const TableWrapper = styled.div`
  width: 100%;
  overflow-x: auto;
`;

export const DocumentTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  min-width: 700px;

  th {
    text-align: left;
    padding: 13px 12px;
    background: #f6f9fa;
    color: #77858e;
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
    border-bottom: 1px solid #e2e8ea;
  }

  td {
    padding: 14px 12px;
    color: #243746;
    font-size: 13px;
    border-bottom: 1px solid #edf0f1;
  }

  tbody tr:hover {
    background: #fafcfc;
  }
`;

export const DocumentName = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 600;
  color: #071b2b;
`;

export const FileIcon = styled.div`
  width: 34px;
  height: 34px;
  border-radius: 8px;
  background: #e8f4f5;
  color: #167d8d;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`;

export const StatusBadge = styled.span`
  display: inline-block;
  padding: 5px 9px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 600;
  background: #e5f5ed;
  color: #208354;
`;

export const ActionGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 7px;
`;

export const IconButton = styled.button`
  width: 31px;
  height: 31px;
  border: 1px solid #e2e8ea;
  border-radius: 7px;
  background: #ffffff;
  color: #52636d;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;

  &:hover {
    background: #e8f4f5;
    color: #167d8d;
  }
`;

export const EmptyState = styled.div`
  text-align: center;
  padding: 45px 15px;
  color: #77858e;

  h3 {
    color: #243746;
    margin: 12px 0 6px;
    font-size: 16px;
  }

  p {
    font-size: 13px;
    margin: 0;
  }
`;

export const ModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 300;
  background: rgba(7, 27, 43, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`;

export const ModalContent = styled.div`
  background: #ffffff;
  width: 100%;
  max-width: 650px;
  max-height: 90vh;
  overflow-y: auto;
  border-radius: 14px;
  padding: 24px;
`;

export const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
  margin-bottom: 20px;

  h3 {
    margin: 0;
    color: #071b2b;
    font-size: 18px;
  }
`;

export const ModalCloseButton = styled.button`
  border: none;
  background: transparent;
  color: #52636d;
  cursor: pointer;
  display: flex;
`;

export const ModalActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 20px;
`;

export const SecondaryButton = styled.button`
  border: 1px solid #e2e8ea;
  background: #ffffff;
  color: #243746;
  border-radius: 8px;
  padding: 10px 16px;
  cursor: pointer;
  font-size: 13px;

  &:hover {
    background: #f6f8f9;
  }
`;

export const PreviewFrame = styled.iframe`
  width: 100%;
  height: 65vh;
  border: 1px solid #e2e8ea;
  border-radius: 8px;
`;

export const PreviewImage = styled.img`
  display: block;
  max-width: 100%;
  max-height: 65vh;
  margin: auto;
  object-fit: contain;
`;

export const Overlay = styled.div`
  display: none;

  @media (max-width: 1050px) {
    display: ${({ $open }) => ($open ? "block" : "none")};
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.45);
    z-index: 90;
  }
`;