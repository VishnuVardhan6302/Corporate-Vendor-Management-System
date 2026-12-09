
import React, { useState } from "react";
import {
  useNavigate,
  useLocation,
  Link,
  Navigate,
} from "react-router-dom";
import styled from "styled-components";

import {
  Building2,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  ChartNoAxesCombined,
  Users,
  CheckCircle2,
} from "lucide-react";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [formData, setFormData] = useState({
    email: localStorage.getItem("rememberedEmail") || "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);

  const [rememberMe, setRememberMe] = useState(
    !!localStorage.getItem("rememberedEmail")
  );

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const loggedInUser = localStorage.getItem("loggedInUser");

  if (loggedInUser) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  const handleLogin = (e) => {
    e.preventDefault();

    const email = formData.email.trim().toLowerCase();
    const password = formData.password;

    if (!email || !password) {
      setError("Please enter your email and password.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const storedUsers = JSON.parse(
        localStorage.getItem("users") || "[]"
      );

      if (!Array.isArray(storedUsers)) {
        throw new Error("Invalid user data");
      }

      const validUser = storedUsers.find(
        (user) =>
          user.email?.trim().toLowerCase() === email &&
          user.password === password
      );

      if (!validUser) {
        setError("Invalid email or password. Please try again.");
        setLoading(false);
        return;
      }

      localStorage.setItem(
        "loggedInUser",
        JSON.stringify(validUser)
      );

      if (rememberMe) {
        localStorage.setItem("rememberedEmail", email);
      } else {
        localStorage.removeItem("rememberedEmail");
      }

      const redirectPath =
        location.state?.from?.pathname || "/dashboard";

      navigate(redirectPath, { replace: true });
    } catch (err) {
      console.error("Login error:", err);
      setError(
        "Unable to retrieve account information. Please try again."
      );
      setLoading(false);
    }
  };

  return (
    <PageWrapper>
      <LoginContainer>
        {/* LEFT BRANDING PANEL */}
        <BrandPanel>
          <BrandContent>
            <BrandLogo>
              <LogoIcon>
                <Building2 size={28} />
              </LogoIcon>

              <BrandName>
                Vendor<span>Sphere</span>
              </BrandName>
            </BrandLogo>

            <BrandHeading>
              Manage your vendors.
              <br />
              Build stronger
              <br />
              <Highlight>business relationships.</Highlight>
            </BrandHeading>

            <BrandDescription>
              A smarter way to manage vendor relationships, monitor
              performance, track contracts, and simplify your
              organization's procurement operations.
            </BrandDescription>

            <FeatureList>
              <FeatureItem>
                <FeatureIcon>
                  <Users size={19} />
                </FeatureIcon>

                <FeatureText>
                  <strong>Vendor Management</strong>
                  <span>Manage all your vendors in one place.</span>
                </FeatureText>

                <CheckCircle2 size={19} />
              </FeatureItem>

              <FeatureItem>
                <FeatureIcon>
                  <ChartNoAxesCombined size={19} />
                </FeatureIcon>

                <FeatureText>
                  <strong>Performance Analytics</strong>
                  <span>Track vendor performance and ratings.</span>
                </FeatureText>

                <CheckCircle2 size={19} />
              </FeatureItem>

              <FeatureItem>
                <FeatureIcon>
                  <ShieldCheck size={19} />
                </FeatureIcon>

                <FeatureText>
                  <strong>Secure Operations</strong>
                  <span>Keep business information organized.</span>
                </FeatureText>

                <CheckCircle2 size={19} />
              </FeatureItem>
            </FeatureList>

            <BrandFooter>
              © {new Date().getFullYear()} VendorSphere. All rights reserved.
            </BrandFooter>
          </BrandContent>
        </BrandPanel>

        {/* RIGHT LOGIN PANEL */}
        <FormPanel>
          <FormContent>
            <MobileBrand>
              <LogoIcon>
                <Building2 size={25} />
              </LogoIcon>

              <BrandName>
                Vendor<span>Sphere</span>
              </BrandName>
            </MobileBrand>

            <FormHeader>
              <WelcomeText>WELCOME BACK</WelcomeText>

              <FormTitle>Sign in to your account</FormTitle>

              <FormSubtitle>
                Enter your credentials to access your dashboard.
              </FormSubtitle>
            </FormHeader>

            <LoginForm onSubmit={handleLogin}>
              {error && (
                <ErrorMessage role="alert">
                  {error}
                </ErrorMessage>
              )}

              <InputGroup>
                <InputLabel htmlFor="email">
                  Email Address
                </InputLabel>

                <InputWrapper>
                  <InputIcon>
                    <Mail size={19} />
                  </InputIcon>

                  <InputField
                    id="email"
                    type="email"
                    name="email"
                    placeholder="Enter your email address"
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="email"
                    required
                  />
                </InputWrapper>
              </InputGroup>

              <InputGroup>
                <PasswordLabelRow>
                  <InputLabel htmlFor="password">
                    Password
                  </InputLabel>

                  <ForgotPassword to="/forgot-password">
                    Forgot password?
                  </ForgotPassword>
                </PasswordLabelRow>

                <InputWrapper>
                  <InputIcon>
                    <LockKeyhole size={19} />
                  </InputIcon>

                  <InputField
                    id="password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="current-password"
                    required
                  />

                  <PasswordToggle
                    type="button"
                    onClick={() =>
                      setShowPassword((prev) => !prev)
                    }
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? (
                      <EyeOff size={19} />
                    ) : (
                      <Eye size={19} />
                    )}
                  </PasswordToggle>
                </InputWrapper>
              </InputGroup>

              <RememberRow>
                <RememberLabel>
                  <RememberCheckbox
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) =>
                      setRememberMe(e.target.checked)
                    }
                  />

                  <span>Remember me</span>
                </RememberLabel>
              </RememberRow>

              <SubmitButton
                type="submit"
                disabled={loading}
              >
                <span>
                  {loading ? "Signing in..." : "Sign In"}
                </span>

                {!loading && <ArrowRight size={19} />}
              </SubmitButton>
            </LoginForm>

            <RegisterText>
              Don't have an account?{" "}
              <RegisterLink to="/register">
                Create an account
              </RegisterLink>
            </RegisterText>

            <SecurityNote>
              <ShieldCheck size={17} />
              <span>Your account information is protected.</span>
            </SecurityNote>
          </FormContent>
        </FormPanel>
      </LoginContainer>
    </PageWrapper>
  );
};

export default Login;

/* =================================
   RESPONSIVE FULL-WIDTH STYLES
================================= */

const PageWrapper = styled.main`
  width: 100%;
  max-width: 100%;
  min-height: 100vh;
  min-height: 100dvh;
  margin: 0;
  padding: 0;
  display: flex;
  overflow-x: clip;
  background: #ffffff;
  box-sizing: border-box;

  * {
    box-sizing: border-box;
  }
`;

const LoginContainer = styled.div`
  width: 100%;
  max-width: 100%;
  min-width: 0;
  min-height: 100vh;
  min-height: 100dvh;
  margin: 0;
  padding: 0;

  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);

  background: #ffffff;
  overflow: hidden;
  box-shadow: none;
  border-radius: 0;

  @media (max-width: 900px) {
    grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  }

  @media (max-width: 768px) {
    grid-template-columns: minmax(0, 1fr);
    min-height: 100vh;
    min-height: 100dvh;
  }
`;

const BrandPanel = styled.section`
  width: 100%;
  min-width: 0;
  min-height: 100vh;
  min-height: 100dvh;

  padding: clamp(25px, 5vw, 70px);
  display: flex;
  align-items: center;
  justify-content: center;

  position: relative;
  overflow: hidden;

  color: #ffffff;
  background: linear-gradient(145deg, #183b36 0%, #102d29 100%);

  &::before {
    content: "";
    position: absolute;
    width: min(380px, 75vw);
    aspect-ratio: 1;
    border: 1px solid rgba(255, 255, 255, 0.07);
    border-radius: 50%;
    top: -150px;
    right: -150px;
    pointer-events: none;
  }

  &::after {
    content: "";
    position: absolute;
    width: min(300px, 65vw);
    aspect-ratio: 1;
    border: 1px solid rgba(255, 255, 255, 0.06);
    border-radius: 50%;
    bottom: -140px;
    left: -120px;
    pointer-events: none;
  }

  @media (max-width: 1050px) {
    padding: 35px;
  }

  @media (max-width: 768px) {
    display: none;
  }
`;

const BrandContent = styled.div`
  width: 100%;
  max-width: 490px;
  min-width: 0;
  margin: auto;
  position: relative;
  z-index: 1;
`;

const BrandLogo = styled.div`
  display: flex;
  align-items: center;
  gap: 13px;
  margin-bottom: clamp(30px, 6vh, 75px);
  min-width: 0;
`;

const LogoIcon = styled.div`
  width: 47px;
  height: 47px;
  border-radius: 13px;
  background: #628b70;
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`;

const BrandName = styled.div`
  min-width: 0;
  font-size: 25px;
  font-weight: 750;
  letter-spacing: -0.8px;
  color: #ffffff;

  span {
    color: #8bb99a;
  }
`;

const BrandHeading = styled.h1`
  font-size: clamp(30px, 3.3vw, 45px);
  line-height: 1.2;
  font-weight: 750;
  letter-spacing: -1.7px;
  margin: 0 0 22px;
  color: #ffffff;
  overflow-wrap: break-word;

  @media (max-width: 1000px) {
    font-size: clamp(28px, 3vw, 36px);
  }
`;

const Highlight = styled.span`
  color: #91bd9c;
`;

const BrandDescription = styled.p`
  color: #c0d0c9;
  font-size: 15px;
  line-height: 1.8;
  margin: 0 0 35px;
  max-width: 430px;
  overflow-wrap: break-word;
`;

const FeatureList = styled.div`
  width: 100%;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 13px;
`;

const FeatureItem = styled.div`
  width: 100%;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 15px;

  border: 1px solid rgba(255, 255, 255, 0.09);
  background: rgba(255, 255, 255, 0.045);
  border-radius: 12px;

  transition: background 0.25s ease, transform 0.25s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.09);
    transform: translateX(4px);
  }

  > svg {
    margin-left: auto;
    color: #8bb99a;
    flex-shrink: 0;
  }
`;

const FeatureIcon = styled.div`
  width: 39px;
  height: 39px;
  border-radius: 10px;
  background: rgba(132, 183, 147, 0.15);
  color: #a2c9ad;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`;

const FeatureText = styled.div`
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;

  strong {
    font-size: 13px;
    font-weight: 650;
    color: #ffffff;
    overflow-wrap: anywhere;
  }

  span {
    font-size: 11px;
    color: #b2c6bc;
    overflow-wrap: anywhere;
  }
`;

const BrandFooter = styled.div`
  margin-top: clamp(25px, 5vh, 55px);
  font-size: 11px;
  color: #91aaa0;
  overflow-wrap: anywhere;
`;

const FormPanel = styled.section`
  width: 100%;
  min-width: 0;
  min-height: 100vh;
  min-height: 100dvh;

  display: flex;
  align-items: center;
  justify-content: center;

  padding: clamp(25px, 5vw, 65px);
  background: #ffffff;
  overflow: hidden;

  @media (max-width: 1050px) {
    padding: 35px;
  }

  @media (max-width: 768px) {
    min-height: 100vh;
    min-height: 100dvh;
    padding: 35px clamp(20px, 6vw, 45px);
  }

  @media (max-width: 420px) {
    padding: 25px 20px;
  }
`;

const FormContent = styled.div`
  width: 100%;
  max-width: 430px;
  min-width: 0;
  margin: auto;
`;

const MobileBrand = styled.div`
  display: none;
  align-items: center;
  gap: 11px;
  margin-bottom: 45px;

  ${LogoIcon} {
    width: 43px;
    height: 43px;
  }

  ${BrandName} {
    color: #243b35;
    font-size: 23px;

    span {
      color: #628b70;
    }
  }

  @media (max-width: 768px) {
    display: flex;
  }
`;

const FormHeader = styled.div`
  width: 100%;
  margin-bottom: 38px;
`;

const WelcomeText = styled.div`
  font-size: 11px;
  font-weight: 750;
  letter-spacing: 2px;
  color: #628b70;
  margin-bottom: 13px;
`;

const FormTitle = styled.h2`
  font-size: clamp(25px, 3vw, 34px);
  font-weight: 750;
  letter-spacing: -1.1px;
  color: #243b35;
  margin: 0 0 12px;
  overflow-wrap: break-word;
`;

const FormSubtitle = styled.p`
  font-size: 14px;
  line-height: 1.7;
  color: #87928d;
  margin: 0;
  overflow-wrap: break-word;
`;

const LoginForm = styled.form`
  width: 100%;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 23px;
`;

const InputGroup = styled.div`
  width: 100%;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 9px;
`;

const InputLabel = styled.label`
  font-size: 13px;
  font-weight: 650;
  color: #34483f;
`;

const PasswordLabelRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
`;

const ForgotPassword = styled(Link)`
  font-size: 12px;
  font-weight: 650;
  color: #628b70;
  text-decoration: none;
  transition: color 0.2s ease;

  &:hover {
    color: #345d43;
    text-decoration: underline;
  }
`;

const InputWrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  min-width: 0;
`;

const InputIcon = styled.div`
  position: absolute;
  left: 15px;
  display: flex;
  align-items: center;
  color: #93a19a;
  pointer-events: none;
`;

const InputField = styled.input`
  display: block;
  width: 100%;
  min-width: 0;
  height: 53px;
  padding: 0 47px;

  border: 1px solid #e1e8e3;
  border-radius: 9px;
  outline: none;

  background: #fbfcfb;
  color: #263d34;
  font-size: 13px;
  font-family: inherit;

  transition: border-color 0.2s ease, box-shadow 0.2s ease,
    background 0.2s ease;

  &::placeholder {
    color: #a8b2ac;
  }

  &:focus {
    border-color: #628b70;
    background: #ffffff;
    box-shadow: 0 0 0 3px rgba(98, 139, 112, 0.11);
  }
`;

const PasswordToggle = styled.button`
  position: absolute;
  right: 14px;
  display: flex;
  align-items: center;
  justify-content: center;

  border: none;
  background: transparent;
  color: #93a19a;
  cursor: pointer;
  padding: 5px;
  flex-shrink: 0;

  &:hover {
    color: #628b70;
  }
`;

const RememberRow = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: -5px;
`;

const RememberLabel = styled.label`
  display: flex;
  align-items: center;
  gap: 9px;
  cursor: pointer;
  font-size: 12px;
  color: #66766d;
`;

const RememberCheckbox = styled.input`
  width: 16px;
  height: 16px;
  accent-color: #628b70;
  cursor: pointer;
  flex-shrink: 0;
`;

const SubmitButton = styled.button`
  width: 100%;
  min-width: 0;
  height: 54px;
  border: none;
  border-radius: 9px;

  background: linear-gradient(135deg, #628b70, #426c52);
  color: #ffffff;

  font-size: 14px;
  font-weight: 700;
  font-family: inherit;

  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;

  cursor: pointer;
  margin-top: 5px;

  box-shadow: 0 7px 17px rgba(66, 108, 82, 0.18);
  transition: transform 0.2s ease, box-shadow 0.2s ease,
    opacity 0.2s ease;

  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 10px 22px rgba(66, 108, 82, 0.25);
  }

  &:active:not(:disabled) {
    transform: translateY(0);
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.7;
  }
`;

const ErrorMessage = styled.div`
  width: 100%;
  min-width: 0;
  padding: 12px 14px;
  border-radius: 8px;

  border: 1px solid #f1caca;
  background: #fff3f3;
  color: #c34242;

  font-size: 12px;
  line-height: 1.5;
  overflow-wrap: anywhere;
`;

const RegisterText = styled.p`
  margin: 30px 0 0;
  text-align: center;
  font-size: 13px;
  color: #87928d;
  overflow-wrap: break-word;
`;

const RegisterLink = styled(Link)`
  color: #628b70;
  font-weight: 700;
  text-decoration: none;

  &:hover {
    color: #345d43;
    text-decoration: underline;
  }
`;

const SecurityNote = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 42px;
  color: #94a29a;
  font-size: 11px;
  text-align: center;

  svg {
    color: #628b70;
    flex-shrink: 0;
  }
`;
