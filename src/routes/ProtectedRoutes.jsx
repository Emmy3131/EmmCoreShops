
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";

const ProtectedRoute = ({ allowedRoles }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading session...
      </div>
    );
  }

  if (!user) {
    return (
      <Navigate
        to={`/login?redirect=${encodeURIComponent(
          location.pathname + location.search
        )}`}
        replace
      />
    );
  }

  const role = String(user.role || "").trim().toLowerCase();

  const roleHome = {
    superadmin: "/superadmin",
    admin: "/admin/dashboard",
    subadmin: "/admin/dashboard",
    vendor: "/vendor/dashboard",
    user: "/",
  };

  const isAdminPath = location.pathname.startsWith("/admin");
  const isSuperAdminPath = location.pathname.startsWith("/superadmin");
  const isVendorPath = location.pathname.startsWith("/vendor");

  const isUserPath =
    location.pathname.startsWith("/user") ||
    [
      "/wishlist",
      "/sell",
      "/profile",
      "/checkout",
      "/payment-success",
      "/withdrawal",
    ].includes(location.pathname);

  // Reject accounts with an invalid or unsupported role.
  if (!roleHome[role]) {
    return <Navigate to="/login" replace />;
  }

  // Explicit role restrictions supplied by individual routes.
  if (allowedRoles && !allowedRoles.includes(role)) {
    return <Navigate to={roleHome[role]} replace />;
  }

  // Super Admin area: only Super Admin.
  if (isSuperAdminPath && role !== "superadmin") {
    return <Navigate to={roleHome[role]} replace />;
  }

  // Admin area: Admin, Super Admin and Assistant Admin.
  if (
    isAdminPath &&
    !["admin", "superadmin", "subadmin"].includes(role)
  ) {
    return <Navigate to={roleHome[role]} replace />;
  }

  // Vendor area: only vendors.
  if (isVendorPath && role !== "vendor") {
    return <Navigate to={roleHome[role]} replace />;
  }

  // Customer-only pages.
  if (isUserPath && role !== "user") {
    return <Navigate to={roleHome[role]} replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
