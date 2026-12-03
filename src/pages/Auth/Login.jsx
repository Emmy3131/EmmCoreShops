
import { useState } from "react";

import {
  FaEye,
  FaEyeSlash,
  FaLock,
  FaEnvelope,
  FaArrowRight,
  FaShieldAlt,
} from "react-icons/fa";

import { Link, useNavigate, useLocation } from "react-router-dom";
import { toast } from "react-toastify";

import api from "../../library/api";
import { useAuth } from "../../Context/AuthContext";
import Button from "../../component/UI/Button";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  /* ================= INPUT HANDLER ================= */

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  /* ================= ROLE REDIRECTION ================= */

  const getDashboardPath = (role) => {
    switch (role) {
      case "superadmin":
        return "/superadmin";

      case "admin":
      case "subadmin":
        return "/admin/dashboard";

      case "vendor":
        return "/vendor/dashboard";

      case "user":
        return "/";

      default:
        return null;
    }
  };

  /* ================= SAFE REDIRECT ================= */

  const getSafeRedirect = (role, redirect) => {
    if (
      !redirect ||
      !redirect.startsWith("/") ||
      redirect.startsWith("//")
    ) {
      return getDashboardPath(role);
    }

    if (role === "superadmin") {
      return redirect.startsWith("/superadmin")
        ? redirect
        : "/superadmin";
    }

    if (role === "admin" || role === "subadmin") {
      return redirect.startsWith("/admin")
        ? redirect
        : "/admin/dashboard";
    }

    if (role === "vendor") {
      return redirect.startsWith("/vendor")
        ? redirect
        : "/vendor/dashboard";
    }

    if (role === "user") {
      if (
        redirect.startsWith("/admin") ||
        redirect.startsWith("/superadmin") ||
        redirect.startsWith("/vendor")
      ) {
        return "/";
      }

      return redirect;
    }

    return getDashboardPath(role);
  };

  /* ================= SUBMIT ================= */

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await api.post("/users/login", formData);

      const token = res.data?.token;
      const responseData = res.data?.data;
      const user = responseData?.user || responseData;

      if (!token || !user) {
        toast.error("Login failed: invalid response from server.");
        return;
      }

      const mergeResult = await login(user, token);

      toast.success("Welcome back!");

      if (mergeResult?.failedCount > 0) {
        toast.warning(
          `${mergeResult.successCount} cart item(s) transferred. ${mergeResult.failedCount} item(s) could not be transferred.`
        );
      } else if (mergeResult?.successCount > 0) {
        toast.success(
          `${mergeResult.successCount} guest cart item(s) transferred successfully.`
        );
      }

      const role = String(user.role || "").toLowerCase();

      const requestedRedirect = new URLSearchParams(
        location.search
      ).get("redirect");

      const destination = getSafeRedirect(
        role,
        requestedRedirect
      );

      if (!destination) {
        toast.error(
          `Unrecognized account role: ${role || "missing"}`
        );
        return;
      }

      navigate(destination, { replace: true });

    } catch (err) {
      toast.error(
        err.response?.data?.message ||
        err.message ||
        "Invalid email or password"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full">

      {/* =========================
          WELCOME HEADER
      ========================= */}

      <div className="mb-8 text-center">

        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
          Welcome back<span className="text-blue-600">.</span>
        </h1>

        <p className="mt-3 text-sm leading-6 text-gray-500 sm:text-base">
          Sign in to your account and continue discovering
          products you'll love.
        </p>

      </div>


      {/* =========================
          LOGIN CARD
      ========================= */}

      <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-[0_15px_50px_rgba(15,23,42,0.06)] sm:p-8">

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* EMAIL */}

          <div>

            <label
              htmlFor="email"
              className="mb-2 block text-sm font-semibold text-gray-800"
            >
              Email Address
            </label>

            <div className="group relative">

              <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 transition group-focus-within:text-blue-600" />

              <input
                id="email"
                type="email"
                name="email"
                required
                autoComplete="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email address"
                className="
                  w-full rounded-xl
                  border border-gray-200
                  bg-gray-50
                  py-3.5 pl-11 pr-4
                  text-sm text-gray-900
                  outline-none transition-all
                  placeholder:text-gray-400
                  hover:border-gray-300
                  focus:border-blue-500
                  focus:bg-white
                  focus:ring-4 focus:ring-blue-500/10
                "
              />

            </div>

          </div>


          {/* PASSWORD */}

          <div>

            <div className="mb-2 flex items-center justify-between">

              <label
                htmlFor="password"
                className="text-sm font-semibold text-gray-800"
              >
                Password
              </label>

              <Link
                to="/forgot-password"
                className="text-xs font-bold text-blue-600 transition hover:text-blue-800 sm:text-sm"
              >
                Forgot Password?
              </Link>

            </div>

            <div className="group relative">

              <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 transition group-focus-within:text-blue-600" />

              <input
                id="password"
                type={showPassword ? "text" : "password"}
                name="password"
                required
                autoComplete="current-password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                className="
                  w-full rounded-xl
                  border border-gray-200
                  bg-gray-50
                  py-3.5 pl-11 pr-12
                  text-sm text-gray-900
                  outline-none transition-all
                  placeholder:text-gray-400
                  hover:border-gray-300
                  focus:border-blue-500
                  focus:bg-white
                  focus:ring-4 focus:ring-blue-500/10
                "
              />

              <button
                type="button"
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword((prev) => !prev)}
                className="
                  absolute right-4 top-1/2
                  -translate-y-1/2
                  text-gray-400
                  transition hover:text-blue-600
                "
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>

            </div>

          </div>


          {/* REMEMBER / SECURITY NOTE */}

          <div className="flex items-center gap-2 text-xs text-gray-500">
            <FaShieldAlt className="text-green-500" />
            Your login details are protected.
          </div>


          {/* LOGIN BUTTON */}

          <Button
            type="submit"
            disabled={loading}
            className="w-full"
          >
            <span className="flex items-center justify-center gap-2">
              {loading ? "Signing you in..." : "Sign In to Your Account"}

              {!loading && <FaArrowRight />}
            </span>
          </Button>

        </form>


        {/* SIGNUP LINK */}

        <div className="mt-7 border-t border-gray-100 pt-6 text-center">

          <p className="text-sm text-gray-500">
            Don't have an account?{" "}

            <Link
              to="/signup"
              className="font-bold text-blue-600 transition hover:text-blue-800"
            >
              Create an account
            </Link>
          </p>

        </div>

      </div>


      {/* BOTTOM MESSAGE */}

      <div className="mt-6 text-center">

        <p className="text-xs leading-6 text-gray-400">
          By signing in, you can manage your account,
          track your orders and enjoy shopping with EmmCoreShops.
        </p>

      </div>

    </div>
  );
};

export default Login;
