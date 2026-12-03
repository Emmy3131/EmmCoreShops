
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { toast } from "react-toastify";

import api from "../../library/api";
import Button from "../../component/UI/Button";

const Signup = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const referralCode = searchParams.get("ref");

  const [loading, setLoading] = useState(false);
  const [agree, setAgree] = useState(false);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    country: "",
    address: "",
    password: "",
    passwordConfirm: "",
    referralCode: referralCode || "",
  });

  // Preserve referral code from the signup URL.
  useEffect(() => {
    if (referralCode) {
      setFormData((prev) => ({
        ...prev,
        referralCode,
      }));
    }
  }, [referralCode]);

  /* ================= INPUT ================= */

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  /* ================= VALIDATION ================= */

  const validateForm = () => {
    if (!formData.firstName.trim()) {
      return "First name is required";
    }

    if (!formData.lastName.trim()) {
      return "Last name is required";
    }

    if (!formData.email.trim()) {
      return "Email is required";
    }

    if (!formData.phone.trim()) {
      return "Phone number is required";
    }

    if (!formData.country.trim()) {
      return "Country is required";
    }

    if (!formData.address.trim()) {
      return "Address is required";
    }

    if (formData.password.length < 8) {
      return "Password must be at least 8 characters";
    }

    if (formData.password !== formData.passwordConfirm) {
      return "Passwords do not match";
    }

    if (!agree) {
      return "Please agree to the Terms and Privacy Policy";
    }

    return null;
  };

  /* ================= SUBMIT ================= */

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationError = validateForm();

    if (validationError) {
      return toast.error(validationError);
    }

    try {
      setLoading(true);

      // Gender and dateOfBirth are completely excluded.
      const payload = {
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        country: formData.country.trim(),
        address: formData.address.trim(),
        password: formData.password,
        passwordConfirm: formData.passwordConfirm,
        ...(formData.referralCode
          ? { referralCode: formData.referralCode }
          : {}),
      };

      const res = await api.post("/users/signup", payload);

      if (res.data?.status === "success") {
        toast.success("Account created successfully 🎉");

        setTimeout(() => {
          navigate("/login");
        }, 800);
      }
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Signup failed. Try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full">
      {/* HEADER */}

      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold">
          Create Your Account
        </h1>

        <p className="text-[var(--color-text-muted)] mt-2">
          Join EmmCoreShops and start shopping today.
        </p>
      </div>

      {/* CARD */}

      <div
        className="
          bg-white
          border
          border-[var(--color-border)]
          rounded-[var(--radius-xl)]
          p-6
          sm:p-8
          shadow-[var(--shadow-lg)]
        "
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* NAME */}

          <div className="grid grid-cols-2 gap-3">
            <input
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              placeholder="First Name"
              autoComplete="given-name"
              className="auth-input"
              required
            />

            <input
              type="text"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              placeholder="Last Name"
              autoComplete="family-name"
              className="auth-input"
              required
            />
          </div>

          {/* EMAIL */}

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email Address"
            autoComplete="email"
            className="auth-input"
            required
          />

          {/* PHONE */}

          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Phone Number"
            autoComplete="tel"
            className="auth-input"
            required
          />

          {/* COUNTRY */}

          <input
            type="text"
            name="country"
            value={formData.country}
            onChange={handleChange}
            placeholder="Country"
            autoComplete="country-name"
            className="auth-input"
            required
          />

          {/* ADDRESS */}

          <textarea
            name="address"
            value={formData.address}
            onChange={handleChange}
            placeholder="Full Address"
            rows="3"
            autoComplete="street-address"
            className="auth-input resize-none"
            required
          />

          {/* REFERRAL CODE */}

          {formData.referralCode && (
            <div
              className="
                bg-blue-50
                border
                border-blue-200
                rounded-xl
                p-3
                text-sm
                text-blue-700
              "
            >
              🎁 You were invited with referral code:

              <span className="font-bold ml-1">
                {formData.referralCode}
              </span>
            </div>
          )}

          {/* PASSWORD */}

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Password"
              autoComplete="new-password"
              className="auth-input pr-12"
              required
              minLength={8}
            />

            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="
                absolute right-4 top-1/2
                -translate-y-1/2
                text-gray-500
              "
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>

          {/* CONFIRM PASSWORD */}

          <div className="relative">
            <input
              type={showConfirmPassword ? "text" : "password"}
              name="passwordConfirm"
              value={formData.passwordConfirm}
              onChange={handleChange}
              placeholder="Confirm Password"
              autoComplete="new-password"
              className="auth-input pr-12"
              required
              minLength={8}
            />

            <button
              type="button"
              onClick={() =>
                setShowConfirmPassword((prev) => !prev)
              }
              aria-label={
                showConfirmPassword
                  ? "Hide confirm password"
                  : "Show confirm password"
              }
              className="
                absolute right-4 top-1/2
                -translate-y-1/2
                text-gray-500
              "
            >
              {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>

          {/* AGREEMENT */}

          <label className="flex gap-3 text-sm text-[var(--color-text-secondary)]">
            <input
              type="checkbox"
              checked={agree}
              onChange={(e) => setAgree(e.target.checked)}
              className="mt-1 accent-blue-600"
            />

            <span>
              I agree to the{" "}

              <Link
                to="/terms"
                className="font-semibold text-[var(--color-primary)]"
              >
                Terms
              </Link>{" "}

              and{" "}

              <Link
                to="/privacy"
                className="font-semibold text-[var(--color-primary)]"
              >
                Privacy Policy
              </Link>
            </span>
          </label>

          {/* BUTTON */}

          <Button
            type="submit"
            disabled={loading || !agree}
            className="w-full"
          >
            {loading ? "Creating Account..." : "Create Account"}
          </Button>
        </form>

        {/* LOGIN LINK */}

        <div className="text-center mt-7">
          <p className="text-sm text-[var(--color-text-muted)]">
            Already have an account?{" "}

            <Link
              to="/login"
              className="font-bold text-[var(--color-primary)]"
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
