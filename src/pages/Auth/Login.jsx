import { useState, useRef,useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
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
  
  
  const { login, isAuthenticated } = useAuth();
  
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();
  
  // Account type
  const [role, setRole] = useState("Admin");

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

  if (loading) return;

  if (!form.email.trim()) {
    showWarning("Email is required.");
    return;
  }

  if (!form.password) {
    showWarning("Password is required.");
    return;
  }

  try {

    setLoading(true);

    await login({
      email: form.email.trim(),
      password: form.password,
      role: role
    });

    showSuccess("Login successful.");

  } catch (error) {

    const response = error.response?.data;

    const validationMessage = response?.errors
      ? Object.values(response.errors).flat().join("\n")
      : null;

    showWarning(
      validationMessage ||
      response?.message ||
      error.message ||
      "Login failed. Please try again."
    );

  } finally {

    setLoading(false);

  }
}
    useEffect(() => {

      if (isAuthenticated) {
        navigate("/country-master", {
          replace: true
        });
      }

    }, [isAuthenticated, navigate]);
   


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
      onClick={() => setRole("Admin")}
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
      onClick={() => setRole("superAdmin")}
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
      disabled={loading}
  >
     {loading ? "Signing in..." : "Sign In"}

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