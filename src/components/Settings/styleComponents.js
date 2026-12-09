
import styled from "styled-components";

export const PageContainer = styled.div`
  display: flex;
  min-height: 100vh;
  background: #EEEEEE;
  color: #243746;
  font-family: "Inter", "Segoe UI", sans-serif;
`;

export const Sidebar = styled.aside`
  width: 270px;
  min-width: 270px;
  background: #071B2B;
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
    transform: translateX(${({ $open }) => ($open ? "0" : "-100%")});
  }
`;

export const Brand = styled.div`
  display: flex;
  align-items: center;
  gap: 11px;
  padding: 2px 9px 29px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.13);
`;

export const BrandIcon = styled.div`
  width: 43px;
  height: 43px;
  min-width: 43px;
  border-radius: 12px;
  background: #167D8D;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #FFFFFF;
`;

export const BrandText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const BrandName = styled.span`
  color: #FFFFFF;
  font-size: 19px;
  font-weight: 750;
`;

export const BrandSubtitle = styled.span`
  color: #B9E4E8;
  font-size: 9px;
  font-weight: 600;
  letter-spacing: 1.7px;
`;

export const SidebarCloseButton = styled.button`
  display: none;
  margin-left: auto;
  background: transparent;
  border: none;
  color: #FFFFFF;
  cursor: pointer;

  @media (max-width: 1050px) {
    display: flex;
  }
`;

export const MenuLabel = styled.p`
  margin: 27px 10px 13px;
  color: #8FA5B4;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 1.5px;
`;

export const MenuItem = styled.button`
  width: 100%;
  min-height: 43px;
  display: flex;
  align-items: center;
  gap: 12px;
  position: relative;
  padding: 10px 11px;
  margin-bottom: 5px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  text-align: left;
  font-family: inherit;
  font-size: 12px;
  font-weight: ${({ $active }) => ($active ? "650" : "500")};
  color: ${({ $active }) => ($active ? "#FFFFFF" : "#B8C7D0")};
  background: ${({ $active }) =>
    $active ? "rgba(22,125,141,0.25)" : "transparent"};
  transition: 0.2s ease;

  &:hover {
    background: rgba(22, 125, 141, 0.2);
    color: #FFFFFF;
  }

  svg {
    flex-shrink: 0;
    color: ${({ $active }) => ($active ? "#B9E4E8" : "#91A6B4")};
  }
`;

export const ActiveIndicator = styled.span`
  position: absolute;
  right: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 3px;
  height: 23px;
  border-radius: 4px;
  background: #B9E4E8;
`;

export const SidebarBottom = styled.div`
  margin-top: auto;
  padding-top: 28px;
`;

export const HelpCard = styled.div`
  padding: 15px;
  margin-bottom: 15px;
  border: 1px solid rgba(185, 228, 232, 0.2);
  border-radius: 11px;
  background: rgba(185, 228, 232, 0.07);
`;

export const HelpIcon = styled.div`
  color: #B9E4E8;
  margin-bottom: 9px;
`;

export const HelpTitle = styled.h4`
  color: #FFFFFF;
  font-size: 13px;
  margin: 0 0 6px;
`;

export const HelpText = styled.p`
  color: #A9BBC5;
  font-size: 10px;
  line-height: 1.6;
  margin: 0;
`;

export const LogoutButton = styled.button`
  width: 100%;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  border: none;
  border-top: 1px solid rgba(255, 255, 255, 0.13);
  background: transparent;
  color: #D7E2E8;
  font-family: inherit;
  font-size: 12px;
  cursor: pointer;

  &:hover {
    color: #B9E4E8;
  }
`;

export const MainContent = styled.main`
  flex: 1;
  min-width: 0;
  width: calc(100% - 270px);
  margin-left: 270px;
  padding: 28px 35px;

  @media (max-width: 1050px) {
    width: 100%;
    margin-left: 0;
  }

  @media (max-width: 768px) {
    padding: 20px 15px;
  }
`;

export const Header = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
  margin-bottom: 30px;
  flex-wrap: wrap;
`;

export const HeaderLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
`;

export const MenuButton = styled.button`
  border: none;
  background: #FFFFFF;
  color: #071B2B;
  padding: 9px;
  border-radius: 8px;
  cursor: pointer;

  @media (min-width: 1051px) {
    display: none;
  }
`;

export const Breadcrumb = styled.div`
  color: #77858E;
  font-size: 13px;
  margin-bottom: 6px;
`;

export const HeaderTitle = styled.h1`
  color: #071B2B;
  font-size: 25px;
  margin: 0;
  font-weight: 700;

  @media (max-width: 600px) {
    font-size: 21px;
  }
`;

export const HeaderRight = styled.div`
  display: flex;
  align-items: center;
  gap: 18px;
`;

export const HeaderDate = styled.span`
  display: flex;
  align-items: center;
  gap: 6px;
  color: #77858E;
  font-size: 13px;

  @media (max-width: 600px) {
    display: none;
  }
`;

export const NotificationButton = styled.button`
  width: 40px;
  height: 40px;
  border: 1px solid #E2E8EA;
  border-radius: 10px;
  background: #FFFFFF;
  color: #243746;
  cursor: pointer;
`;

export const UserAvatar = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #167D8D;
  color: #FFFFFF;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
`;

export const PageHeading = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 15px;
  margin-bottom: 25px;
`;

export const PageTitle = styled.h2`
  color: #071B2B;
  font-size: 23px;
  margin: 0 0 7px;
`;

export const PageDescription = styled.p`
  color: #77858E;
  font-size: 14px;
  margin: 0;
`;

export const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 22px;
  align-items: start;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

export const SettingsCard = styled.section`
  background: #FFFFFF;
  border: 1px solid #E2E8EA;
  border-radius: 12px;
  padding: 24px;
  margin-bottom: 5px;
  min-width: 0;

  @media (max-width: 600px) {
    padding: 17px;
  }
`;

export const CardHeader = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 13px;
  margin-bottom: 24px;
  color: #167D8D;

  > svg {
    flex-shrink: 0;
    margin-top: 2px;
  }
`;

export const CardTitle = styled.h3`
  color: #071B2B;
  font-size: 17px;
  margin: 0 0 6px;
`;

export const CardDescription = styled.p`
  color: #77858E;
  font-size: 12px;
  margin: 0;
  line-height: 1.5;
`;

export const FormGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;

  @media (max-width: 550px) {
    grid-template-columns: 1fr;
  }
`;

export const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;

  label {
    color: #243746;
    font-size: 13px;
    font-weight: 600;
  }
`;

export const FullWidth = styled.div`
  grid-column: 1 / -1;
`;

export const StyledInput = styled.input`
  width: 100%;
  box-sizing: border-box;
  padding: 12px;
  border: 1px solid #E2E8EA;
  border-radius: 8px;
  background: #FFFFFF;
  color: #243746;
  font-size: 13px;
  outline: none;

  &:focus {
    border-color: #167D8D;
    box-shadow: 0 0 0 2px rgba(22, 125, 141, 0.08);
  }

  &::placeholder {
    color: #AAB5BA;
  }
`;

export const StyledSelect = styled.select`
  width: 100%;
  box-sizing: border-box;
  padding: 12px;
  border: 1px solid #E2E8EA;
  border-radius: 8px;
  background: #FFFFFF;
  color: #243746;
  font-size: 13px;
  outline: none;
  cursor: pointer;

  &:focus {
    border-color: #167D8D;
  }
`;

export const PrimaryButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px 18px;
  background: #167D8D;
  color: #FFFFFF;
  border: none;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.2s;

  &:hover {
    background: #116674;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

export const SecondaryButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px 15px;
  background: #FFFFFF;
  color: #167D8D;
  border: 1px solid #167D8D;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    background: #EAF5F6;
  }
`;

export const ToggleRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
  padding: 14px 0;
`;

export const ToggleInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;

  strong {
    color: #243746;
    font-size: 13px;
  }

  span {
    color: #77858E;
    font-size: 11px;
    line-height: 1.5;
  }
`;

export const ToggleSwitch = styled.input`
  appearance: none;
  width: 42px;
  height: 23px;
  flex-shrink: 0;
  background: #CBD4D8;
  border-radius: 20px;
  position: relative;
  cursor: pointer;
  transition: 0.2s;

  &::before {
    content: "";
    width: 17px;
    height: 17px;
    position: absolute;
    top: 3px;
    left: 3px;
    background: #FFFFFF;
    border-radius: 50%;
    transition: 0.2s;
  }

  &:checked {
    background: #167D8D;
  }

  &:checked::before {
    transform: translateX(19px);
  }
`;

export const Divider = styled.div`
  height: 1px;
  background: #E8EDEF;
`;

export const SuccessMessage = styled.div`
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 13px 16px;
  margin-bottom: 20px;
  background: #E7F6EF;
  color: #23845A;
  border: 1px solid #C7E9D7;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 600;
`;

export const MobileOverlay = styled.div`
  display: ${({ $open }) => ($open ? "block" : "none")};
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.45);
  z-index: 999;

  @media (min-width: 1051px) {
    display: none;
  }
`;
