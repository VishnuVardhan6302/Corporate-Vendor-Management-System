
import React, {
  useEffect,
  useState
} from "react";
import {
  Bell,
  Save,
  UserCircle,
  Lock,
  ShieldCheck,
  Eye,
  EyeOff,
  CheckCircle
} from "lucide-react";

import {
  ContentGrid,
  SettingsCard,
  CardHeader,
  CardTitle,
  CardDescription,
  FormGrid,
  FormGroup,
  FullWidth,
  StyledInput,
  StyledSelect,
  PrimaryButton,
  ToggleRow,
  ToggleInfo,
  ToggleSwitch,
  Divider,
  SuccessMessage
} from "./styleComponents";

import AppLayout, {
  PageHeading,
  PROFILE_EVENT
} from "../AppLayout";

const readJSON = (key, fallback) => {
  try {
    const value = JSON.parse(localStorage.getItem(key) || "null");
    return value ?? fallback;
  } catch {
    return fallback;
  }
};

// Finds the logged-in account in the registered users list.
const findUserIndex = (users, loggedInUser) => {
  if (!Array.isArray(users) || !loggedInUser) return -1;

  return users.findIndex(
    (user) =>
      (loggedInUser.id && user.id === loggedInUser.id) ||
      user.email?.toLowerCase() === loggedInUser.email?.toLowerCase()
  );
};

const Settings = () => {

  const [showPassword, setShowPassword] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    role: "Administrator"
  });

  const [password, setPassword] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });

  const [preferences, setPreferences] = useState({
    contractAlerts: true,
    vendorUpdates: true,
    documentAlerts: true,
    performanceAlerts: true,
    emailNotifications: false
  });

  useEffect(() => {
    const loggedInUser = readJSON("loggedInUser", null);
    const savedProfile = readJSON("adminProfile", null);

    // The saved profile only belongs to the account it was saved for.
    const ownProfile =
      savedProfile &&
      loggedInUser &&
      savedProfile.email?.toLowerCase() === loggedInUser.email?.toLowerCase()
        ? savedProfile
        : null;

    if (loggedInUser || ownProfile) {
      setProfile({
        name:
          loggedInUser?.fullName ||
          loggedInUser?.name ||
          ownProfile?.name ||
          "",
        email: loggedInUser?.email || ownProfile?.email || "",
        phone: loggedInUser?.phone || ownProfile?.phone || "",
        role: loggedInUser?.role || ownProfile?.role || "Administrator"
      });
    }

    const savedPreferences = readJSON("adminPreferences", null);

    if (savedPreferences) {
      setPreferences((previous) => ({
        ...previous,
        ...savedPreferences
      }));
    }
  }, []);

  const handleProfileChange = (e) => {
    const { name, value } = e.target;

    setProfile((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handlePreferenceChange = (name) => {
    setPreferences((previous) => ({
      ...previous,
      [name]: !previous[name]
    }));
  };

  const showSuccess = (message) => {
    setSuccessMessage(message);
    window.scrollTo({ top: 0, behavior: "smooth" });

    window.setTimeout(() => {
      setSuccessMessage("");
    }, 3000);
  };

  const handleProfileSave = (e) => {
    e.preventDefault();

    const name = profile.name.trim();
    const email = profile.email.trim().toLowerCase();

    if (!name || !email) {
      alert("Name and email are required.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    const loggedInUser = readJSON("loggedInUser", null);
    const users = readJSON("users", []);
    const userIndex = findUserIndex(users, loggedInUser);

    const emailTaken = users.some(
      (user, index) =>
        index !== userIndex && user.email?.toLowerCase() === email
    );

    if (emailTaken) {
      alert("This email is already used by another account.");
      return;
    }

    const updatedProfile = {
      ...profile,
      name,
      email,
      phone: profile.phone.trim()
    };

    const updates = {
      fullName: name,
      name,
      email,
      phone: updatedProfile.phone,
      role: updatedProfile.role
    };

    localStorage.setItem("adminProfile", JSON.stringify(updatedProfile));

    if (loggedInUser) {
      localStorage.setItem(
        "loggedInUser",
        JSON.stringify({ ...loggedInUser, ...updates })
      );
    }

    // Keep the account itself in step, so the changes survive logging out.
    if (userIndex !== -1) {
      users[userIndex] = { ...users[userIndex], ...updates };
      localStorage.setItem("users", JSON.stringify(users));
    }

    setProfile(updatedProfile);
    window.dispatchEvent(new Event(PROFILE_EVENT));
    showSuccess("Profile updated successfully.");
  };

  const handlePreferencesSave = () => {
    localStorage.setItem(
      "adminPreferences",
      JSON.stringify(preferences)
    );

    showSuccess("Notification preferences saved successfully.");
  };

  const handlePasswordSave = (e) => {
    e.preventDefault();

    if (
      !password.currentPassword ||
      !password.newPassword ||
      !password.confirmPassword
    ) {
      alert("Please fill all password fields.");
      return;
    }

    if (password.newPassword.length < 8) {
      alert("New password must contain at least 8 characters.");
      return;
    }

    if (password.newPassword !== password.confirmPassword) {
      alert("New password and confirm password do not match.");
      return;
    }

    const loggedInUser = readJSON("loggedInUser", null);
    const users = readJSON("users", []);
    const userIndex = findUserIndex(users, loggedInUser);

    if (userIndex === -1) {
      alert("Your account could not be found. Please log in again.");
      return;
    }

    if (users[userIndex].password !== password.currentPassword) {
      alert("Current password is incorrect.");
      return;
    }

    if (password.newPassword === password.currentPassword) {
      alert("New password must be different from the current password.");
      return;
    }

    users[userIndex] = {
      ...users[userIndex],
      password: password.newPassword
    };

    localStorage.setItem("users", JSON.stringify(users));

    if (loggedInUser) {
      localStorage.setItem(
        "loggedInUser",
        JSON.stringify({ ...loggedInUser, password: password.newPassword })
      );
    }

    showSuccess("Password updated successfully.");

    setPassword({
      currentPassword: "",
      newPassword: "",
      confirmPassword: ""
    });
  };




  return (
    <AppLayout
      title="Admin Settings"
      breadcrumbs={["Administration", "Settings"]}
    >
        <PageHeading
          eyebrow="ADMINISTRATION"
          title="Admin Settings"
          description="Manage your account, security and notification preferences."
        />

        {successMessage && (
          <SuccessMessage>
            <CheckCircle size={18} />
            {successMessage}
          </SuccessMessage>
        )}

        <ContentGrid>
          {/* Profile Settings */}
          <SettingsCard>
            <CardHeader>
              <UserCircle size={22} />
              <div>
                <CardTitle>Profile Information</CardTitle>
                <CardDescription>
                  Update your administrator details.
                </CardDescription>
              </div>
            </CardHeader>

            <form onSubmit={handleProfileSave}>
              <FormGrid>
                <FormGroup>
                  <label>Full Name</label>
                  <StyledInput
                    name="name"
                    value={profile.name}
                    onChange={handleProfileChange}
                    placeholder="Enter full name"
                    required
                  />
                </FormGroup>

                <FormGroup>
                  <label>Email Address</label>
                  <StyledInput
                    type="email"
                    name="email"
                    value={profile.email}
                    onChange={handleProfileChange}
                    placeholder="Enter email"
                    required
                  />
                </FormGroup>

                <FormGroup>
                  <label>Phone Number</label>
                  <StyledInput
                    name="phone"
                    value={profile.phone}
                    onChange={handleProfileChange}
                    placeholder="Enter phone number"
                  />
                </FormGroup>

                <FormGroup>
                  <label>Role</label>
                  <StyledSelect
                    name="role"
                    value={profile.role}
                    onChange={handleProfileChange}
                  >
                    <option value="Administrator">Administrator</option>
                    <option value="Manager">Manager</option>
                  </StyledSelect>
                </FormGroup>

                <FullWidth>
                  <PrimaryButton type="submit">
                    <Save size={16} />
                    Save Profile
                  </PrimaryButton>
                </FullWidth>
              </FormGrid>
            </form>
          </SettingsCard>

          {/* Password Settings */}
          <SettingsCard>
            <CardHeader>
              <ShieldCheck size={22} />
              <div>
                <CardTitle>Security Settings</CardTitle>
                <CardDescription>
                  Change the password you use to sign in.
                </CardDescription>
              </div>
            </CardHeader>

            <form onSubmit={handlePasswordSave}>
              <FormGrid>
                <FullWidth>
                  <FormGroup>
                    <label>Current Password</label>
                    <StyledInput
                      type="password"
                      value={password.currentPassword}
                      onChange={(e) =>
                        setPassword({
                          ...password,
                          currentPassword: e.target.value
                        })
                      }
                      placeholder="Enter current password"
                      required
                    />
                  </FormGroup>
                </FullWidth>

                <FullWidth>
                  <FormGroup>
                    <label>New Password</label>

                    <div style={{ position: "relative" }}>
                      <StyledInput
                        type={showPassword ? "text" : "password"}
                        value={password.newPassword}
                        onChange={(e) =>
                          setPassword({
                            ...password,
                            newPassword: e.target.value
                          })
                        }
                        placeholder="Enter new password"
                        required
                      />

                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        style={{
                          position: "absolute",
                          right: "12px",
                          top: "12px",
                          border: "none",
                          background: "transparent",
                          cursor: "pointer",
                          color: "#77858E"
                        }}
                      >
                        {showPassword ? (
                          <EyeOff size={18} />
                        ) : (
                          <Eye size={18} />
                        )}
                      </button>
                    </div>
                  </FormGroup>
                </FullWidth>

                <FullWidth>
                  <FormGroup>
                    <label>Confirm New Password</label>
                    <StyledInput
                      type="password"
                      value={password.confirmPassword}
                      onChange={(e) =>
                        setPassword({
                          ...password,
                          confirmPassword: e.target.value
                        })
                      }
                      placeholder="Confirm new password"
                      required
                    />
                  </FormGroup>
                </FullWidth>

                <FullWidth>
                  <PrimaryButton type="submit">
                    <Lock size={16} />
                    Update Password
                  </PrimaryButton>
                </FullWidth>
              </FormGrid>
            </form>
          </SettingsCard>

          {/* Notification Preferences */}
          <SettingsCard>
            <CardHeader>
              <Bell size={22} />
              <div>
                <CardTitle>Notification Preferences</CardTitle>
                <CardDescription>
                  Choose which updates you want to receive.
                </CardDescription>
              </div>
            </CardHeader>

            <ToggleRow>
              <ToggleInfo>
                <strong>Contract Expiry Alerts</strong>
                <span>
                  Receive reminders for upcoming contract expiry.
                </span>
              </ToggleInfo>

              <ToggleSwitch
                type="checkbox"
                checked={preferences.contractAlerts}
                onChange={() => handlePreferenceChange("contractAlerts")}
              />
            </ToggleRow>

            <Divider />

            <ToggleRow>
              <ToggleInfo>
                <strong>Vendor Updates</strong>
                <span>
                  Get notified about new vendor registrations.
                </span>
              </ToggleInfo>

              <ToggleSwitch
                type="checkbox"
                checked={preferences.vendorUpdates}
                onChange={() => handlePreferenceChange("vendorUpdates")}
              />
            </ToggleRow>

            <Divider />

            <ToggleRow>
              <ToggleInfo>
                <strong>Document Alerts</strong>
                <span>
                  Receive updates when vendor documents are uploaded.
                </span>
              </ToggleInfo>

              <ToggleSwitch
                type="checkbox"
                checked={preferences.documentAlerts}
                onChange={() => handlePreferenceChange("documentAlerts")}
              />
            </ToggleRow>

            <Divider />

            <ToggleRow>
              <ToggleInfo>
                <strong>Performance Alerts</strong>
                <span>
                  Receive vendor performance updates.
                </span>
              </ToggleInfo>

              <ToggleSwitch
                type="checkbox"
                checked={preferences.performanceAlerts}
                onChange={() => handlePreferenceChange("performanceAlerts")}
              />
            </ToggleRow>

            <Divider />

            <ToggleRow>
              <ToggleInfo>
                <strong>Email Notifications</strong>
                <span>
                  Save your email notification preference.
                </span>
              </ToggleInfo>

              <ToggleSwitch
                type="checkbox"
                checked={preferences.emailNotifications}
                onChange={() => handlePreferenceChange("emailNotifications")}
              />
            </ToggleRow>

            <PrimaryButton
              type="button"
              onClick={handlePreferencesSave}
              style={{ marginTop: "20px" }}
            >
              <Save size={16} />
              Save Preferences
            </PrimaryButton>
          </SettingsCard>
        </ContentGrid>
    </AppLayout>
  );
};

export default Settings;
