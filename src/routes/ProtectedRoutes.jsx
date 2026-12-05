
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";

const ProtectedRoute = ({
  allowedRoles,
  requiredPermissions = [],
}) => {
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

  // Reject unsupported account roles.
  if (!roleHome[role]) {
    return <Navigate to="/login" replace />;
  }

  // Explicit role restrictions.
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

  // Permission-level protection for Assistant Admins.
  // Full admins automatically have all administrative permissions.
  if (
    role === "subadmin" &&
    requiredPermissions.length > 0
  ) {
    const userPermissions = Array.isArray(user.permissions)
      ? user.permissions
      : [];

    const hasRequiredPermissions = requiredPermissions.every(
      (permission) => userPermissions.includes(permission)
    );

    if (!hasRequiredPermissions) {
      return <Navigate to="/admin/dashboard" replace />;
    }
  }

  return <Outlet />;
};

export default ProtectedRoute;
