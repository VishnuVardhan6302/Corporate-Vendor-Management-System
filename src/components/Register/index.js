
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import styled from "styled-components";
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Building2,
  Phone,
  ArrowRight,
  ShieldCheck,
  CheckCircle,
} from "lucide-react";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    company: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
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

  const handleRegister = (e) => {
    e.preventDefault();

    const {
      fullName,
      email,
      phone,
      company,
      password,
      confirmPassword,
    } = formData;

    // Check empty fields
    if (
      !fullName.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !company.trim() ||
      !password ||
      !confirmPassword
    ) {
      setError("Please fill in all the fields.");
      return;
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    // Validate password
    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    // Confirm password
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    // Get existing users
    const existingUsers = JSON.parse(
      localStorage.getItem("users") || "[]"
    );

    // Check duplicate email
    const userExists = existingUsers.some(
      (user) =>
        user.email.toLowerCase() === email.trim().toLowerCase()
    );

    if (userExists) {
      setError("This email is already registered. Please login.");
      return;
    }

    // Save user details
    const newUser = {
      id: Date.now(),
      fullName: fullName.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      company: company.trim(),
      password: password,
      createdAt: new Date().toISOString(),
    };

    localStorage.setItem(
      "users",
      JSON.stringify([...existingUsers, newUser])
    );

    setSuccess("Registration successful! Redirecting to login...");

    // Navigate to login page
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
            JOIN OUR PLATFORM
          </Tagline>

          <h1>
            Build Stronger
            <br />
            <Highlight>Business</Highlight>
            <br />
            Relationships.
          </h1>

          <p>
            Create your account and experience a smarter
            approach to vendor management, business
            relationships, and performance tracking.
          </p>

          <FeatureList>
            <Feature>
              <FeatureIcon>
                <User size={19} />
              </FeatureIcon>
              <div>
                <strong>Easy Account Setup</strong>
                <span>Get started with a simple registration process</span>
              </div>
            </Feature>

            <Feature>
              <FeatureIcon>
                <Building2 size={19} />
              </FeatureIcon>
              <div>
                <strong>Business Management</strong>
                <span>Manage your company and vendor information</span>
              </div>
            </Feature>

            <Feature>
              <FeatureIcon>
                <ShieldCheck size={19} />
              </FeatureIcon>
              <div>
                <strong>Secure Access</strong>
                <span>Keep your account information organized</span>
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
        <RegisterCard>
          <MobileBrand>
            <Building2 size={27} />
            <strong>VendorSphere</strong>
          </MobileBrand>

          <WelcomeText>
            <SmallText>CREATE YOUR ACCOUNT</SmallText>
            <h2>Get started today</h2>
            <p>
              Fill in your details to create your business account.
            </p>
          </WelcomeText>

          <Form onSubmit={handleRegister}>
            <InputGroup>
              <label>Full Name</label>
              <InputWrapper>
                <User size={18} />
                <input
                  type="text"
                  name="fullName"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={handleChange}
                  autoComplete="name"
                />
              </InputWrapper>
            </InputGroup>

            <InputGroup>
              <label>Email Address</label>
              <InputWrapper>
                <Mail size={18} />
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email address"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                />
              </InputWrapper>
            </InputGroup>

            <TwoColumn>
              <InputGroup>
                <label>Phone Number</label>
                <InputWrapper>
                  <Phone size={18} />
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone number"
                    value={formData.phone}
                    onChange={handleChange}
                    autoComplete="tel"
                  />
                </InputWrapper>
              </InputGroup>

              <InputGroup>
                <label>Company Name</label>
                <InputWrapper>
                  <Building2 size={18} />
                  <input
                    type="text"
                    name="company"
                    placeholder="Company"
                    value={formData.company}
                    onChange={handleChange}
                    autoComplete="organization"
                  />
                </InputWrapper>
              </InputGroup>
            </TwoColumn>

            <InputGroup>
              <label>Password</label>
              <InputWrapper>
                <Lock size={18} />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Create a password (8+ characters)"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="new-password"
                />
                <PasswordToggle
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </PasswordToggle>
              </InputWrapper>
            </InputGroup>

            <InputGroup>
              <label>Confirm Password</label>
              <InputWrapper>
                <Lock size={18} />
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  placeholder="Confirm your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  autoComplete="new-password"
                />
                <PasswordToggle
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                  aria-label="Toggle confirm password visibility"
                >
                  {showConfirmPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </PasswordToggle>
              </InputWrapper>
            </InputGroup>

            {error && <ErrorMessage>{error}</ErrorMessage>}

            {success && (
              <SuccessMessage>
                <CheckCircle size={17} />
                {success}
              </SuccessMessage>
            )}

            <RegisterButton type="submit">
              Create Account
              <ArrowRight size={19} />
            </RegisterButton>
          </Form>

          <LoginText>
            Already have an account?{" "}
            <Link to="/login">Sign in</Link>
          </LoginText>

          <SecurityNote>
            <ShieldCheck size={17} />
            Your information is protected and secure.
          </SecurityNote>
        </RegisterCard>
      </RightSection>
    </PageWrapper>
  );
};

export default Register;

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
  padding: 35px 8%;
  background: linear-gradient(145deg, #142d40, #1c4650, #244e4a);
  color: white;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  position: relative;
  overflow: hidden;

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
  margin: 35px 0;

  h1 {
    font-size: clamp(35px, 4vw, 55px);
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
  gap: 20px;
  margin-top: 30px;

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
    font-size: 13px;
    margin-bottom: 5px;
  }

  span {
    font-size: 11px;
    color: #b5c9ca;
  }
`;

const FeatureIcon = styled.div`
  width: 42px;
  height: 42px;
  border-radius: 10px;
  background: rgba(255,255,255,0.1);
  display: grid;
  place-items: center;
  color: #8cdbac;
  flex-shrink: 0;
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
  padding: 35px 6%;

  @media (max-width: 768px) {
    width: 100%;
    padding: 35px 6%;
  }
`;

const RegisterCard = styled.div`
  width: 100%;
  max-width: 480px;
`;

const MobileBrand = styled.div`
  display: none;
  align-items: center;
  gap: 10px;
  color: #245c4b;
  font-size: 20px;
  margin-bottom: 25px;

  @media (max-width: 768px) {
    display: flex;
  }
`;

const WelcomeText = styled.div`
  margin-bottom: 25px;

  h2 {
    font-size: 29px;
    color: #203442;
    margin: 10px 0;
  }

  p {
    color: #82909b;
    font-size: 13px;
  }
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
  gap: 15px;
`;

const TwoColumn = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;

const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;

  label {
    color: #354854;
    font-size: 12px;
    font-weight: 600;
  }
`;

const InputWrapper = styled.div`
  height: 48px;
  border: 1px solid #dce3e8;
  background: white;
  border-radius: 8px;
  padding: 0 12px;
  display: flex;
  align-items: center;
  gap: 10px;
  color: #87949e;
  min-width: 0;
  transition: 0.2s;

  &:focus-within {
    border-color: #579879;
    box-shadow: 0 0 0 3px rgba(87,152,121,0.1);
  }

  input {
    flex: 1;
    width: 0;
    min-width: 0;
    border: none;
    outline: none;
    background: transparent;
    font-size: 12px;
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
  flex-shrink: 0;
`;

const ErrorMessage = styled.div`
  color: #d33e3e;
  font-size: 12px;
  background: #fff0f0;
  padding: 10px;
  border-radius: 6px;
`;

const SuccessMessage = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  color: #26764c;
  font-size: 12px;
  background: #eaf8ef;
  padding: 10px;
  border-radius: 6px;
`;

const RegisterButton = styled.button`
  width: 100%;
  height: 51px;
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
  margin-top: 5px;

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
  margin-top: 23px;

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
  margin-top: 25px;
`;
