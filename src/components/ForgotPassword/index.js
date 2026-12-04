
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import styled from "styled-components";
import {
  Building2,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  CheckCircle,
} from "lucide-react";

const ForgotPassword = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [emailVerified, setEmailVerified] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setError("");
    setSuccess("");
  };

  // Verify registered email
  const handleVerifyEmail = (e) => {
    e.preventDefault();

    if (!formData.email.trim()) {
      setError("Please enter your registered email address.");
      return;
    }

    const users = JSON.parse(
      localStorage.getItem("users") || "[]"
    );

    const existingUser = users.find(
      (user) =>
        user.email.toLowerCase() ===
        formData.email.trim().toLowerCase()
    );

    if (!existingUser) {
      setError("No account found with this email address.");
      return;
    }

    setEmailVerified(true);
    setError("");
    setSuccess("Email verified! You can now create a new password.");
  };

  // Reset password
  const handleResetPassword = (e) => {
    e.preventDefault();

    const { email, newPassword, confirmPassword } = formData;

    if (!newPassword || !confirmPassword) {
      setError("Please fill in all password fields.");
      return;
    }

    if (newPassword.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    const users = JSON.parse(
      localStorage.getItem("users") || "[]"
    );

    const userIndex = users.findIndex(
      (user) =>
        user.email.toLowerCase() === email.trim().toLowerCase()
    );

    if (userIndex === -1) {
      setError("User account not found. Please verify your email again.");
      setEmailVerified(false);
      return;
    }

    // Update existing user password
    users[userIndex].password = newPassword;

    localStorage.setItem("users", JSON.stringify(users));

    // Clear form
    setFormData({
      email: "",
      newPassword: "",
      confirmPassword: "",
    });

    setSuccess("Password reset successfully! Redirecting to login...");

    setTimeout(() => {
      navigate("/login");
    }, 1500);
  };

  return (
    <PageWrapper>
      {/* LEFT SECTION */}
      <LeftSection>
        <Brand>
          <LogoIcon>
            <Building2 size={27} />
          </LogoIcon>

          <BrandText>
            <h2>VendorSphere</h2>
            <span>MANAGEMENT SYSTEM</span>
          </BrandText>
        </Brand>

        <HeroContent>
          <Tagline>
            <span />
            ACCOUNT RECOVERY
          </Tagline>

          <h1>
            Secure Your
            <br />
            Account.
            <br />
            <Highlight>Stay Connected.</Highlight>
          </h1>

          <p>
            Forgot your password? Don't worry. Recover your
            account and get back to managing your vendors,
            contracts, and business relationships.
          </p>

          <FeatureList>
            <Feature>
              <FeatureIcon>
                <ShieldCheck size={19} />
              </FeatureIcon>
              <div>
                <strong>Account Protection</strong>
                <span>Keep your business account protected</span>
              </div>
            </Feature>

            <Feature>
              <FeatureIcon>
                <Lock size={19} />
              </FeatureIcon>
              <div>
                <strong>Password Recovery</strong>
                <span>Reset your password with a simple process</span>
              </div>
            </Feature>

            <Feature>
              <FeatureIcon>
                <CheckCircle size={19} />
              </FeatureIcon>
              <div>
                <strong>Quick Access</strong>
                <span>Return to your dashboard after recovery</span>
              </div>
            </Feature>
          </FeatureList>
        </HeroContent>

        <LeftFooter>
          © 2026 VendorSphere. All rights reserved.
        </LeftFooter>
      </LeftSection>

      {/* RIGHT SECTION */}
      <RightSection>
        <RecoveryCard>
          <MobileBrand>
            <Building2 size={27} />
            <strong>VendorSphere</strong>
          </MobileBrand>

          <BackLink to="/login">
            <ArrowLeft size={17} />
            Back to Login
          </BackLink>

          <WelcomeText>
            <IconCircle>
              <Lock size={27} />
            </IconCircle>

            <SmallText>ACCOUNT RECOVERY</SmallText>

            <h2>Forgot Password?</h2>

            <p>
              {emailVerified
                ? "Create a new password for your account."
                : "Enter your registered email address to recover your account."}
            </p>
          </WelcomeText>

          {!emailVerified ? (
            <Form onSubmit={handleVerifyEmail}>
              <InputGroup>
                <label>Email Address</label>

                <InputWrapper>
                  <Mail size={19} />

                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your registered email"
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="email"
                  />
                </InputWrapper>
              </InputGroup>

              {error && <ErrorMessage>{error}</ErrorMessage>}

              {success && <SuccessMessage>{success}</SuccessMessage>}

              <SubmitButton type="submit">
                Verify Email
                <ArrowRight size={19} />
              </SubmitButton>
            </Form>
          ) : (
            <Form onSubmit={handleResetPassword}>
              <VerifiedEmail>
                <CheckCircle size={17} />
                {formData.email}
              </VerifiedEmail>

              <InputGroup>
                <label>New Password</label>

                <InputWrapper>
                  <Lock size={19} />

                  <input
                    type={showPassword ? "text" : "password"}
                    name="newPassword"
                    placeholder="Enter new password"
                    value={formData.newPassword}
                    onChange={handleChange}
                    autoComplete="new-password"
                  />

                  <PasswordToggle
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff size={19} />
                    ) : (
                      <Eye size={19} />
                    )}
                  </PasswordToggle>
                </InputWrapper>
              </InputGroup>

              <InputGroup>
                <label>Confirm New Password</label>

                <InputWrapper>
                  <Lock size={19} />

                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    placeholder="Confirm new password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    autoComplete="new-password"
                  />

                  <PasswordToggle
                    type="button"
                    onClick={() =>
                      setShowConfirmPassword(!showConfirmPassword)
                    }
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={19} />
                    ) : (
                      <Eye size={19} />
                    )}
                  </PasswordToggle>
                </InputWrapper>
              </InputGroup>

              <PasswordHint>
                Password must contain at least 8 characters.
              </PasswordHint>

              {error && <ErrorMessage>{error}</ErrorMessage>}

              {success && <SuccessMessage>{success}</SuccessMessage>}

              <SubmitButton type="submit">
                Reset Password
                <ArrowRight size={19} />
              </SubmitButton>
            </Form>
          )}

          <LoginText>
            Remember your password?{" "}
            <Link to="/login">Sign In</Link>
          </LoginText>

          <SecurityNote>
            <ShieldCheck size={17} />
            Your account security matters to us.
          </SecurityNote>
        </RecoveryCard>
      </RightSection>
    </PageWrapper>
  );
};

export default ForgotPassword;

// ---------------- STYLED COMPONENTS ----------------

const PageWrapper = styled.div`
  min-height: 100vh;
  display: flex;
  background: #f6f8fb;
  font-family: "Inter", sans-serif;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const LeftSection = styled.section`
  width: 50%;
  min-height: 100vh;
  padding: 38px 8%;
  background: linear-gradient(145deg, #142d40, #1c4650, #244e4a);
  color: white;
  display: flex;
  flex-direction: column;
  justify-content: space-between;

  @media (max-width: 768px) {
    width: 100%;
    min-height: auto;
    padding: 25px 7%;
  }
`;

const Brand = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const LogoIcon = styled.div`
  width: 48px;
  height: 48px;
  background: #6bb68a;
  border-radius: 12px;
  display: grid;
  place-items: center;
`;

const BrandText = styled.div`
  h2 {
    margin: 0;
    font-size: 22px;
  }

  span {
    font-size: 9px;
    letter-spacing: 2px;
    color: #b5d0c5;
  }
`;

const HeroContent = styled.div`
  max-width: 520px;
  margin: 45px 0;

  h1 {
    font-size: clamp(36px, 4.2vw, 58px);
    line-height: 1.15;
    margin: 22px 0;
    font-weight: 700;
    letter-spacing: -1.5px;
  }

  p {
    color: #c2d2d4;
    line-height: 1.8;
    font-size: 14px;
    max-width: 440px;
  }

  @media (max-width: 768px) {
    margin: 30px 0 10px;

    h1 {
      font-size: 34px;
    }
  }
`;

const Tagline = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  color: #a8d6b7;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 2px;

  span {
    height: 2px;
    width: 25px;
    background: #80c79a;
  }
`;

const Highlight = styled.span`
  color: #81d6a0;
`;

const FeatureList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  margin-top: 40px;

  @media (max-width: 768px) {
    display: none;
  }
`;

const Feature = styled.div`
  display: flex;
  align-items: center;
  gap: 15px;

  strong, span {
    display: block;
  }

  strong {
    font-size: 14px;
    margin-bottom: 5px;
  }

  span {
    font-size: 12px;
    color: #b5c9ca;
  }
`;

const FeatureIcon = styled.div`
  width: 43px;
  height: 43px;
  border-radius: 10px;
  background: rgba(255,255,255,0.1);
  display: grid;
  place-items: center;
  color: #8cdbac;
`;

const LeftFooter = styled.div`
  color: #a9c0c0;
  font-size: 11px;

  @media (max-width: 768px) {
    display: none;
  }
`;

const RightSection = styled.section`
  width: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 50px 7%;

  @media (max-width: 768px) {
    width: 100%;
    padding: 45px 6%;
  }
`;

const RecoveryCard = styled.div`
  width: 100%;
  max-width: 440px;
`;

const MobileBrand = styled.div`
  display: none;
  align-items: center;
  gap: 10px;
  color: #245c4b;
  font-size: 20px;
  margin-bottom: 30px;

  @media (max-width: 768px) {
    display: flex;
  }
`;

const BackLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
  color: #59836e;
  font-size: 13px;
  margin-bottom: 35px;
  font-weight: 600;

  &:hover {
    color: #28664e;
  }
`;

const WelcomeText = styled.div`
  margin-bottom: 30px;

  h2 {
    font-size: 30px;
    color: #203442;
    margin: 12px 0;
  }

  p {
    color: #82909b;
    font-size: 14px;
    line-height: 1.6;
  }

  @media (max-width: 480px) {
    h2 {
      font-size: 26px;
    }
  }
`;

const IconCircle = styled.div`
  width: 58px;
  height: 58px;
  border-radius: 15px;
  background: #e7f3eb;
  color: #39845e;
  display: grid;
  place-items: center;
  margin-bottom: 22px;
`;

const SmallText = styled.span`
  color: #4e9872;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 2px;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 22px;
`;

const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;

  label {
    color: #354854;
    font-size: 13px;
    font-weight: 600;
  }
`;

const InputWrapper = styled.div`
  height: 53px;
  border: 1px solid #dce3e8;
  background: white;
  border-radius: 9px;
  padding: 0 15px;
  display: flex;
  align-items: center;
  gap: 12px;
  color: #87949e;
  transition: 0.2s;

  &:focus-within {
    border-color: #579879;
    box-shadow: 0 0 0 3px rgba(87,152,121,0.1);
  }

  input {
    flex: 1;
    min-width: 0;
    border: none;
    outline: none;
    background: transparent;
    font-size: 13px;
    color: #273b47;

    &::placeholder {
      color: #aab4bb;
    }
  }
`;

const PasswordToggle = styled.button`
  border: none;
  background: transparent;
  color: #87949e;
  cursor: pointer;
  display: flex;
  padding: 4px;
`;

const PasswordHint = styled.p`
  font-size: 11px;
  color: #8b999f;
  margin-top: -12px;
`;

const VerifiedEmail = styled.div`
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 12px;
  background: #eaf8ef;
  border-radius: 8px;
  color: #26764c;
  font-size: 13px;
  overflow-wrap: anywhere;
`;

const ErrorMessage = styled.div`
  color: #d33e3e;
  font-size: 12px;
  background: #fff0f0;
  padding: 11px;
  border-radius: 6px;
`;

const SuccessMessage = styled.div`
  color: #26764c;
  font-size: 12px;
  background: #eaf8ef;
  padding: 11px;
  border-radius: 6px;
`;

const SubmitButton = styled.button`
  width: 100%;
  height: 54px;
  border: none;
  border-radius: 9px;
  background: #28664e;
  color: white;
  font-size: 14px;
  font-weight: 600;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  transition: 0.3s;

  &:hover {
    background: #1d513e;
    transform: translateY(-2px);
    box-shadow: 0 7px 18px rgba(40,102,78,0.2);
  }
`;

const LoginText = styled.p`
  text-align: center;
  color: #7b8992;
  font-size: 13px;
  margin-top: 30px;

  a {
    color: #39845e;
    font-weight: 700;
    text-decoration: none;
  }
`;

const SecurityNote = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  color: #82918d;
  font-size: 11px;
  margin-top: 38px;
`;
