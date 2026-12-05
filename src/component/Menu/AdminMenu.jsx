
import { useAuth } from "../../Context/AuthContext";
import MenuItem from "./MenuItem";

import {
  FaChartBar,
  FaUsers,
  FaShoppingBag,
  FaBoxOpen,
  FaTags,
  FaStar,
  FaUserFriends,
  FaMoneyBillWave,
  FaFileAlt,
  FaStore,
  FaEnvelope,
  FaCog,
  FaImage,
  FaFileCode,
  FaUsersCog,
  FaUserPlus,
} from "react-icons/fa";

const AdminMenu = ({ user: userProp }) => {
  const { user: authUser } = useAuth();

  const user = userProp || authUser;

  const role = String(user?.role || "").trim().toLowerCase();

  const isSuperAdmin = role === "superadmin";
  const isFullAdmin = ["superadmin", "admin"].includes(role);
  const isSubAdmin = role === "subadmin";

  const permissions = Array.isArray(user?.permissions)
    ? user.permissions
    : [];

  const hasPermission = (permission) => {
    if (isFullAdmin) return true;

    return isSubAdmin && permissions.includes(permission);
  };

  // Dashboard is available to all administrative roles.
  const canAccessDashboard = ["admin", "superadmin", "subadmin"].includes(role);

  return (
    <>
      {/* =====================================
          SUPER ADMIN MENU
      ===================================== */}

      {isSuperAdmin && (
        <>
          <div className="px-3 mb-3">
            <p className="text-[10px] uppercase tracking-widest font-bold text-blue-500">
              Super Admin
            </p>
          </div>

          <MenuItem
            to="/superadmin"
            title="Overview"
            icon={<FaChartBar />}
          />

          <MenuItem
            to="/superadmin/staff"
            title="Assistant Admins"
            icon={<FaUsersCog />}
          />

          <MenuItem
            to="/superadmin/staff/create"
            title="Create Assistant Admin"
            icon={<FaUserPlus />}
          />

          <div className="px-3 mt-6 mb-3">
            <p className="text-[10px] uppercase tracking-widest font-bold text-blue-500">
              Admin Management
            </p>
          </div>

          <MenuItem
            to="/superadmin/admins"
            title="Admin Accounts"
            icon={<FaUsers />}
          />

          <MenuItem
            to="/superadmin/admins/create"
            title="Create Admin"
            icon={<FaUserPlus />}
          />

          <div className="px-3 mt-6 mb-3">
            <p className="text-[10px] uppercase tracking-widest font-bold text-slate-400">
              Admin Operations
            </p>
          </div>
        </>
      )}

      {/* =====================================
          GENERAL ADMIN MENU
      ===================================== */}

      {!isSuperAdmin && (
        <div className="px-3 mb-3">
          <p className="text-[10px] uppercase tracking-widest font-bold text-slate-400">
            Main Menu
          </p>
        </div>
      )}

      {/* DASHBOARD */}

      {canAccessDashboard && (
        <MenuItem
          to="/admin/dashboard"
          title="Dashboard"
          icon={<FaChartBar />}
        />
      )}

      {/* CUSTOMERS */}

      {hasPermission("customers:read") && (
        <MenuItem
          to="/admin/users"
          title="Manage Users"
          icon={<FaUsers />}
        />
      )}

      {/* ORDERS */}

      {hasPermission("orders:read") && (
        <MenuItem
          to="/admin/orders"
          title="Orders"
          icon={<FaShoppingBag />}
        />
      )}

      {/* PRODUCTS */}

      {hasPermission("products:read") && (
        <MenuItem
          to="/admin/products"
          title="Products"
          icon={<FaBoxOpen />}
        />
      )}

      {/* FULL ADMIN AND SUPER ADMIN ONLY */}

      {isFullAdmin && (
        <>
          <MenuItem
            to="/admin/category"
            title="Category"
            icon={<FaTags />}
          />

          <MenuItem
            to="/admin/reviews"
            title="Reviews"
            icon={<FaStar />}
          />

          <MenuItem
            to="/admin/referral"
            title="Referral Management"
            icon={<FaUserFriends />}
          />

          <MenuItem
            to="/admin/withdral"
            title="Withdrawal Management"
            icon={<FaMoneyBillWave />}
          />

          <MenuItem
            to="/admin/report"
            title="Report"
            icon={<FaFileAlt />}
          />

          <MenuItem
            to="/admin/vendors"
            title="Vendors"
            icon={<FaStore />}
          />

          <MenuItem
            to="/admin/newsletter"
            title="Newsletter"
            icon={<FaEnvelope />}
          />

          <MenuItem
            to="/admin/profile"
            title="Settings"
            icon={<FaCog />}
          />

          <MenuItem
            to="/admin/hero-banners"
            title="Hero Banners"
            icon={<FaImage />}
          />

          <MenuItem
            to="/admin/cms-pages"
            title="CMS Pages"
            icon={<FaFileCode />}
          />
        </>
      )}
    </>
  );
};

export default AdminMenu;
