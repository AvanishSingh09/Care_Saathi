import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";

import {
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
  FiUser,
  FiShield,
  FiArrowRight,
  FiCheckCircle,
  FiActivity
} from "react-icons/fi";

import { Button } from "@/Components/ui/button";
import { Label } from "@/Components/ui/label";
import { Checkbox } from "@/Components/ui/checkbox";

import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupButton
} from "@/Components/ui/input-group";

import {
  showWarning,
  showSuccess
} from "../../utils/alert";


import "./Login.css";

export default function Login() {

  const navigate = useNavigate();

  // Account type
  const [role, setRole] = useState("admin");

  // Password visibility
  const [showPassword, setShowPassword] = useState(false);

  // Form state
  const [form, setForm] = useState({
    email: "",
    password: "",
    remember: false
  });

  // Input references
  const emailRef = useRef(null);
  const passwordRef = useRef(null);

  // Handle input changes
  function handleChange(e) {
    const { name, value } = e.target;

    setForm(prev => ({
      ...prev,
      [name]: value
    }));
  }

  // Form validation
  async function handleSubmit(e) {
    e.preventDefault();

    const email = form.email.trim();
    const password = form.password;

    // Email required
    if (!email) {
      await showWarning(
        "Validation Error",
        "Email address is required."
      );

      emailRef.current?.focus();
      return;
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      await showWarning(
        "Invalid Email",
        "Please enter a valid email address."
      );

      emailRef.current?.focus();
      return;
    }

    // Password required
    if (!password.trim()) {
      await showWarning(
        "Validation Error",
        "Password is required."
      );

      passwordRef.current?.focus();
      return;
    }

    // Temporary frontend login
    await showSuccess(
      "Validation Successful",
      "Welcome to CareSaathi!"
    );

    navigate("/country-master", { replace: true });
  }

  // Keep your existing return and JSX below
  return (
    <div className="cs-login-page">

      {/* LEFT SECTION */}
      <section className="cs-brand-panel">

        <div className="cs-brand">
          <div className="cs-logo">
            <FiActivity />
          </div>

          <div>
            <h1>CareSaathi</h1>
            <p>Your partner in better care.</p>
          </div>
        </div>

        <div className="cs-brand-content">

         <div className="cs-healthcare-symbol">
            <FiActivity />
         </div>

          <h2>
            Empowering healthcare.
            <br />
            <span>Simplifying management.</span>
          </h2>

          <p className="cs-description">
            One unified platform for smarter healthcare
            administration and seamless operations.
          </p>

          <div className="cs-features">

            <p>
              <FiCheckCircle />
              Centralized healthcare management
            </p>

            <p>
              <FiCheckCircle />
              Role-based access control
            </p>

            <p>
              <FiCheckCircle />
              Seamless administrative operations
            </p>

          </div>
        </div>

        <footer className="cs-brand-footer">
          © {new Date().getFullYear()} CareSaathi.
          All rights reserved.
        </footer>

      </section>

      {/* RIGHT SECTION */}
      <section className="cs-form-panel">

        <div className="cs-login-card">

          <div className="cs-portal-label">
            <FiShield />
            ADMINISTRATION PORTAL
          </div>

          <h2>Welcome back</h2>

          <p className="cs-subtitle">
            Sign in to access your CareSaathi workspace.
          </p>

           <form onSubmit={handleSubmit} noValidate>

  {/* ROLE SELECTION */}

  <Label className="cs-label">
    Select account type
  </Label>

  <div className="cs-role-container">

    <button
      type="button"
      aria-pressed={role === "admin"}
      className={`cs-role-card ${
        role === "admin" ? "selected" : ""
      }`}
      onClick={() => setRole("admin")}
    >
      <FiUser />
      <strong>Admin</strong>
      <small>Operations</small>
    </button>

    <button
      type="button"
      aria-pressed={role === "superadmin"}
      className={`cs-role-card ${
        role === "superadmin" ? "selected" : ""
      }`}
      onClick={() => setRole("superadmin")}
    >
      <FiShield />
      <strong>Super Admin</strong>
      <small>Full access</small>
    </button>

  </div>

  {/* EMAIL FIELD */}

  <div className="cs-form-group">

    <Label htmlFor="cs-email">
      Email address
    </Label>

    <InputGroup className="cs-shadcn-input">

      <InputGroupAddon>
        <FiMail />
      </InputGroupAddon>

      <InputGroupInput
        ref={emailRef}
        id="cs-email"
        type="email"
        name="email"
        placeholder="Enter your email"
        value={form.email}
        onChange={handleChange}
        autoComplete="username"
        required
      />

    </InputGroup>

  </div>

  {/* PASSWORD FIELD */}

  <div className="cs-form-group">

    <Label htmlFor="cs-password">
      Password
    </Label>

    <InputGroup className="cs-shadcn-input">

      <InputGroupAddon>
        <FiLock />
      </InputGroupAddon>

      <InputGroupInput
        ref={passwordRef}
        id="cs-password"
        type={showPassword ? "text" : "password"}
        name="password"
        placeholder="Enter your password"
        value={form.password}
        onChange={handleChange}
        autoComplete="current-password"
        required
      />

      <InputGroupAddon align="inline-end">

        <InputGroupButton
          type="button"
          size="icon-xs"
          aria-label={
            showPassword ? "Hide password" : "Show password"
          }
          onClick={() => setShowPassword(prev => !prev)}
        >
          {showPassword ? <FiEyeOff /> : <FiEye />}
        </InputGroupButton>

      </InputGroupAddon>

    </InputGroup>

  </div>

  {/* REMEMBER ME */}

  <div className="cs-form-options">

    <div className="cs-remember">

      <Checkbox
        id="cs-remember"
        checked={form.remember}
        onCheckedChange={checked =>
          setForm(prev => ({
            ...prev,
            remember: checked === true
          }))
        }
      />

      <Label htmlFor="cs-remember">
        Remember me
      </Label>

    </div>

  </div>

  {/* LOGIN BUTTON */}

  <Button
    type="submit"
    className="cs-login-button"
  >
    Sign in as {
      role === "admin" ? "Admin" : "Super Admin"
    }

    <FiArrowRight />

  </Button>

</form>

          <div className="cs-security-note">
            <FiLock />
            Authorized personnel only
          </div>

        </div>
      </section>
    </div>
  );
}