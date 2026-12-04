
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import styled from "styled-components";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  Building2,
  ArrowRight,
  ShieldCheck,
  Users,
  TrendingUp,
} from "lucide-react";

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError("");
  };

  const handleLogin = (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      setError("Please enter your email and password.");
      return;
    }

    // Use the same localStorage key as your Register component.
    const users = JSON.parse(
      localStorage.getItem("users") || "[]"
    );

    const validUser = users.find(
      (user) =>
        user.email.toLowerCase() === formData.email.toLowerCase() &&
        user.password === formData.password
    );

    if (validUser) {
      localStorage.setItem("loggedInUser", JSON.stringify(validUser));

      if (rememberMe) {
        localStorage.setItem("rememberedEmail", formData.email);
      } else {
        localStorage.removeItem("rememberedEmail");
      }

      navigate("/dashboard");
    } else {
      setError("Invalid email or password. Please try again.");
    }
  };

  return (
    <PageWrapper>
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
            <span></span>
            SMART VENDOR MANAGEMENT
          </Tagline>

          <h1>
            Manage Your
            <br />
            Vendors. <Highlight>Grow</Highlight>
            <br />
            Your Business.
          </h1>

          <p>
            A smarter way to manage vendor relationships,
            monitor performance, track contracts, and
            streamline your business operations.
          </p>

          <FeatureList>
            <Feature>
              <FeatureIcon><Users size={19} /></FeatureIcon>
              <div>
                <strong>Vendor Management</strong>
                <span>Manage all your vendors in one place</span>
              </div>
            </Feature>

            <Feature>
              <FeatureIcon><TrendingUp size={19} /></FeatureIcon>
              <div>
                <strong>Performance Tracking</strong>
                <span>Monitor vendor performance and growth</span>
              </div>
            </Feature>

            <Feature>
              <FeatureIcon><ShieldCheck size={19} /></FeatureIcon>
              <div>
                <strong>Secure Operations</strong>
                <span>Keep your business information organized</span>
              </div>
            </Feature>
          </FeatureList>
        </HeroContent>

        <LeftFooter>
          © 2026 VendorSphere. All rights reserved.
        </LeftFooter>
      </LeftSection>

      <RightSection>
        <LoginCard>
          <MobileBrand>
            <Building2 size={28} />
            <strong>VendorSphere</strong>
          </MobileBrand>

          <WelcomeText>
            <SmallText>WELCOME BACK</SmallText>
            <h2>Sign in to your account</h2>
            <p>
              Enter your credentials to access your dashboard.
            </p>
          </WelcomeText>

          <Form onSubmit={handleLogin}>
            <InputGroup>
              <label>Email Address</label>
              <InputWrapper>
                <Mail size={19} />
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

            <InputGroup>
              <label>Password</label>
              <InputWrapper>
                <Lock size={19} />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="current-password"
                />
                <PasswordToggle
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </PasswordToggle>
              </InputWrapper>
            </InputGroup>

            <Options>
              <Remember>
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                Remember me
              </Remember>

              <Link to="/forgot-password">
                Forgot password?
              </Link>
            </Options>

            {error && <ErrorMessage>{error}</ErrorMessage>}

            <LoginButton type="submit">
              Sign In
              <ArrowRight size={19} />
            </LoginButton>
          </Form>

          <Divider>
            <span>OR</span>
          </Divider>

          <RegisterText>
            Don't have an account?{" "}
            <Link to="/register">Create an account</Link>
          </RegisterText>

          <SecurityNote>
            <ShieldCheck size={17} />
            Your information is protected and secure.
          </SecurityNote>
        </LoginCard>
      </RightSection>
    </PageWrapper>
  );
};

export default Login;

// ---------------- STYLES ----------------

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
  position: relative;
  overflow: hidden;

  &::after {
    content: "";
    position: absolute;
    width: 400px;
    height: 400px;
    border: 1px solid rgba(255,255,255,0.09);
    border-radius: 50%;
    right: -180px;
    bottom: -130px;
  }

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
    letter-spacing: 0.3px;
  }

  span {
    font-size: 9px;
    letter-spacing: 2px;
    color: #b5d0c5;
  }
`;

const HeroContent = styled.div`
  max-width: 520px;
  margin: 55px 0;

  h1 {
    font-size: clamp(36px, 4.2vw, 59px);
    line-height: 1.15;
    margin: 22px 0;
    font-weight: 700;
    letter-spacing: -1.5px;
  }

  p {
    color: #c2d2d4;
    line-height: 1.8;
    font-size: 15px;
    max-width: 440px;
  }

  @media (max-width: 768px) {
    margin: 35px 0 10px;

    h1 {
      font-size: 34px;
    }

    p {
      font-size: 13px;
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

const LoginCard = styled.div`
  width: 100%;
  max-width: 440px;
`;

const MobileBrand = styled.div`
  display: none;
  align-items: center;
  gap: 10px;
  color: #245c4b;
  font-size: 20px;
  margin-bottom: 35px;

  @media (max-width: 768px) {
    display: flex;
  }
`;

const WelcomeText = styled.div`
  margin-bottom: 35px;

  h2 {
    font-size: 30px;
    color: #203442;
    margin: 12px 0;
  }

  p {
    color: #82909b;
    font-size: 14px;
  }

  @media (max-width: 480px) {
    h2 {
      font-size: 25px;
    }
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
  gap: 23px;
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

const Options = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  font-size: 12px;

  a {
    color: #39845e;
    font-weight: 600;
    text-decoration: none;
  }
`;

const Remember = styled.label`
  display: flex;
  align-items: center;
  gap: 7px;
  color: #667782;
  cursor: pointer;

  input {
    accent-color: #39845e;
  }
`;

const ErrorMessage = styled.div`
  color: #d33e3e;
  font-size: 12px;
  background: #fff0f0;
  padding: 11px;
  border-radius: 6px;
`;

const LoginButton = styled.button`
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

const Divider = styled.div`
  display: flex;
  align-items: center;
  gap: 15px;
  margin: 30px 0;
  color: #a0abb3;
  font-size: 11px;

  &::before, &::after {
    content: "";
    flex: 1;
    height: 1px;
    background: #e4e9ed;
  }
`;

const RegisterText = styled.p`
  text-align: center;
  color: #7b8992;
  font-size: 13px;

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
