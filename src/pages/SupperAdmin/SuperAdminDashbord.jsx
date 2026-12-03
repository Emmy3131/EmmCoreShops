import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

import api from "../../library/api";

const formatNumber = (value) =>
  new Intl.NumberFormat("en-NG").format(value || 0);

const formatCurrency = (value) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 2,
  }).format(value || 0);

const formatDate = (date) => {
  if (!date) return "N/A";

  return new Date(date).toLocaleDateString("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const StatCard = ({ title, value, description, icon, color }) => (
  <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
    <div className="flex items-start justify-between gap-3">
      <div>
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <h3 className="mt-3 text-2xl font-bold text-slate-900">
          {value}
        </h3>
        <p className="mt-2 text-xs text-slate-500">{description}</p>
      </div>

      <div
        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-xl ${color}`}
      >
        {icon}
      </div>
    </div>
  </div>
);

const SectionHeader = ({ title, link, linkText }) => (
  <div className="flex items-center justify-between gap-3">
    <h2 className="text-lg font-bold text-slate-900">{title}</h2>

    {link && (
      <Link
        to={link}
        className="text-sm font-semibold text-blue-600 transition hover:text-blue-700"
      >
        {linkText || "View All"}
      </Link>
    )}
  </div>
);

const getUserName = (user) => {
  if (!user) return "Guest";

  return (
    `${user.firstName || ""} ${user.lastName || ""}`.trim() ||
    user.email ||
    "Unknown User"
  );
};

const SuperAdminDashboard = () => {
  const [overview, setOverview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const fetchOverview = useCallback(async (showRefresh = false) => {
    try {
      if (showRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      setError("");

      const response = await api.get("/superadmin/overview");

      const data = response.data?.data;

      if (!data) {
        throw new Error("Invalid dashboard response from server.");
      }

      setOverview(data);
    } catch (err) {
      console.error("SUPER ADMIN DASHBOARD ERROR:", err);

      const message =
        err.response?.data?.message ||
        err.message ||
        "Unable to load Super Admin dashboard.";

      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchOverview();
  }, [fetchOverview]);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />
          <p className="mt-4 text-sm font-medium text-slate-500">
            Loading platform overview...
          </p>
        </div>
      </div>
    );
  }

  if (error && !overview) {
    return (
      <div className="rounded-2xl border border-red-200 bg-white p-8 text-center shadow-sm">
        <div className="text-4xl">⚠️</div>

        <h2 className="mt-4 text-xl font-bold text-slate-900">
          Dashboard unavailable
        </h2>

        <p className="mt-2 text-sm text-slate-500">{error}</p>

        <button
          onClick={() => fetchOverview()}
          className="mt-5 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
        >
          Try Again
        </button>
      </div>
    );
  }

  const users = overview?.users || {};
  const staff = overview?.staff || {};
  const products = overview?.products || {};
  const orders = overview?.orders || {};
  const revenue = overview?.revenue || {};

  const recentUsers = overview?.recentUsers || [];
  const recentOrders = overview?.recentOrders || [];
  const lowStockList = overview?.lowStockList || [];

  return (
    <div className="space-y-8 pb-10">
      {/* HEADER */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-semibold text-blue-600">
            EMMCORE GLOBAL NETWORKS
          </p>

          <h1 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
            Super Admin Overview
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Monitor and manage the entire EmmCoreShops platform.
          </p>
        </div>

        <button
          onClick={() => fetchOverview(true)}
          disabled={refreshing}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:opacity-60"
        >
          <span className={refreshing ? "animate-spin" : ""}>↻</span>
          {refreshing ? "Refreshing..." : "Refresh Dashboard"}
        </button>
      </div>

      {error && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
          Dashboard refresh failed: {error}. Showing the last successfully
          loaded information.
        </div>
      )}

      {/* USERS AND STAFF */}
      <section className="space-y-4">
        <SectionHeader title="Users & Staff" />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Accounts"
            value={formatNumber(users.totalAccounts)}
            description="All registered accounts"
            icon="👥"
            color="bg-blue-50 text-blue-600"
          />

          <StatCard
            title="Customers"
            value={formatNumber(users.totalCustomers)}
            description={`${formatNumber(users.activeCustomers)} active customers`}
            icon="🛍️"
            color="bg-cyan-50 text-cyan-600"
          />

          <StatCard
            title="Vendors"
            value={formatNumber(users.totalVendors)}
            description="Registered vendor accounts"
            icon="🏪"
            color="bg-purple-50 text-purple-600"
          />

          <StatCard
            title="Admin Accounts"
            value={formatNumber(staff.totalAdmins)}
            description={`${formatNumber(staff.activeAdmins)} active admins`}
            icon="🛡️"
            color="bg-indigo-50 text-indigo-600"
          />

          <StatCard
            title="Super Admins"
            value={formatNumber(staff.totalSuperAdmins)}
            description="Platform owners and controllers"
            icon="👑"
            color="bg-amber-50 text-amber-600"
          />

          <StatCard
            title="Assistant Admins"
            value={formatNumber(staff.totalAssistantAdmins)}
            description={`${formatNumber(staff.activeAssistantAdmins)} active accounts`}
            icon="👨‍💻"
            color="bg-teal-50 text-teal-600"
          />

          <StatCard
            title="Inactive Customers"
            value={formatNumber(users.inactiveCustomers)}
            description="Customers with inactive status"
            icon="⏸️"
            color="bg-orange-50 text-orange-600"
          />

          <StatCard
            title="Assistant Admin Slots"
            value={`${formatNumber(staff.assistantAdminSlotsRemaining)} / ${formatNumber(staff.assistantAdminLimit)}`}
            description="Available Assistant Admin slots"
            icon="🎯"
            color="bg-green-50 text-green-600"
          />
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="space-y-4">
        <SectionHeader title="Product Overview" />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Products"
            value={formatNumber(products.totalProducts)}
            description="All products in inventory"
            icon="📦"
            color="bg-blue-50 text-blue-600"
          />

          <StatCard
            title="Active Products"
            value={formatNumber(products.activeProducts)}
            description="Products available in the store"
            icon="✅"
            color="bg-green-50 text-green-600"
          />

          <StatCard
            title="Low Stock"
            value={formatNumber(products.lowStockProducts)}
            description="Products with 1–10 units"
            icon="⚠️"
            color="bg-orange-50 text-orange-600"
          />

          <StatCard
            title="Out of Stock"
            value={formatNumber(products.outOfStockProducts)}
            description="Products with zero inventory"
            icon="🚫"
            color="bg-red-50 text-red-600"
          />
        </div>
      </section>

      {/* ORDERS */}
      <section className="space-y-4">
        <SectionHeader title="Order Overview" />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Orders"
            value={formatNumber(orders.totalOrders)}
            description="All customer orders"
            icon="🛒"
            color="bg-blue-50 text-blue-600"
          />

          <StatCard
            title="Pending Orders"
            value={formatNumber(orders.pendingOrders)}
            description="Awaiting processing"
            icon="⏳"
            color="bg-orange-50 text-orange-600"
          />

          <StatCard
            title="Processing Orders"
            value={formatNumber(orders.processingOrders)}
            description="Currently being processed"
            icon="⚙️"
            color="bg-purple-50 text-purple-600"
          />

          <StatCard
            title="Shipped Orders"
            value={formatNumber(orders.shippedOrders)}
            description="Orders dispatched"
            icon="🚚"
            color="bg-cyan-50 text-cyan-600"
          />

          <StatCard
            title="Delivered Orders"
            value={formatNumber(orders.deliveredOrders)}
            description="Successfully delivered"
            icon="📬"
            color="bg-green-50 text-green-600"
          />

          <StatCard
            title="Cancelled Orders"
            value={formatNumber(orders.cancelledOrders)}
            description="Cancelled customer orders"
            icon="❌"
            color="bg-red-50 text-red-600"
          />

          <StatCard
            title="Paid Orders"
            value={formatNumber(orders.paidOrders)}
            description="Successfully paid orders"
            icon="💳"
            color="bg-teal-50 text-teal-600"
          />

          <StatCard
            title="Failed Payments"
            value={formatNumber(orders.failedPayments)}
            description="Orders with failed payments"
            icon="⚠️"
            color="bg-rose-50 text-rose-600"
          />
        </div>
      </section>

      {/* REVENUE */}
      <section className="rounded-2xl bg-gradient-to-r from-blue-700 to-cyan-600 p-6 text-white shadow-lg">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-medium text-blue-100">
              Total Paid Revenue
            </p>

            <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
              {formatCurrency(revenue.totalRevenue)}
            </h2>

            <p className="mt-2 text-sm text-blue-100">
              Revenue from orders marked as paid.
            </p>
          </div>

          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 text-3xl">
            ₦
          </div>
        </div>
      </section>

      {/* RECENT ORDERS */}
      <section className="space-y-4">
        <SectionHeader
          title="Recent Orders"
          link="/admin/orders"
          linkText="Manage Orders"
        />

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          {recentOrders.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-500">
              No orders found yet.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[650px] text-left">
                <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                  <tr>
                    <th className="px-5 py-4">Customer</th>
                    <th className="px-5 py-4">Order Date</th>
                    <th className="px-5 py-4">Amount</th>
                    <th className="px-5 py-4">Payment</th>
                    <th className="px-5 py-4">Order Status</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {recentOrders.map((order) => (
                    <tr key={order._id} className="text-sm">
                      <td className="px-5 py-4 font-semibold text-slate-800">
                        {getUserName(order.user)}
                      </td>

                      <td className="px-5 py-4 text-slate-500">
                        {formatDate(order.createdAt)}
                      </td>

                      <td className="px-5 py-4 font-semibold text-slate-800">
                        {formatCurrency(order.totalPrice)}
                      </td>

                      <td className="px-5 py-4">
                        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium capitalize text-slate-700">
                          {order.paymentStatus || "pending"}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium capitalize text-blue-700">
                          {order.orderStatus || "pending"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>

      {/* RECENT USERS AND LOW STOCK */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <section className="space-y-4">
          <SectionHeader
            title="Recently Registered Accounts"
            link="/admin/customers"
            linkText="Manage Customers"
          />

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            {recentUsers.length === 0 ? (
              <p className="text-center text-sm text-slate-500">
                No registered accounts found.
              </p>
            ) : (
              <div className="space-y-4">
                {recentUsers.map((user) => (
                  <div
                    key={user._id}
                    className="flex items-center justify-between gap-3 border-b border-slate-100 pb-4 last:border-0 last:pb-0"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-slate-800">
                        {getUserName(user)}
                      </p>

                      <p className="mt-1 truncate text-xs text-slate-500">
                        {user.email}
                      </p>
                    </div>

                    <div className="shrink-0 text-right">
                      <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold capitalize text-blue-700">
                        {user.role}
                      </span>

                      <p className="mt-2 text-xs text-slate-400">
                        {formatDate(user.createdAt)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        <section className="space-y-4">
          <SectionHeader
            title="Low Stock Products"
            link="/admin/products"
            linkText="Manage Products"
          />

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            {lowStockList.length === 0 ? (
              <p className="text-center text-sm text-slate-500">
                No low-stock products found.
              </p>
            ) : (
              <div className="space-y-4">
                {lowStockList.map((product) => (
                  <div
                    key={product._id}
                    className="flex items-center gap-3 border-b border-slate-100 pb-4 last:border-0 last:pb-0"
                  >
                    {product.image ? (
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-12 w-12 rounded-xl border border-slate-100 object-cover"
                      />
                    ) : (
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100">
                        📦
                      </div>
                    )}

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-slate-800">
                        {product.name}
                      </p>

                      <p className="mt-1 text-xs text-slate-500">
                        {formatCurrency(product.price)}
                      </p>
                    </div>

                    <span className="shrink-0 rounded-full bg-orange-50 px-3 py-1 text-xs font-bold text-orange-700">
                      {product.stock} left
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </div>

      {/* QUICK ACCESS */}
      <section className="space-y-4">
        <SectionHeader title="Quick Management Access" />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: "Manage Assistant Admins",
              description: "View, create and manage limited-access staff.",
              link: "/superadmin/staff",
              icon: "👨‍💻",
            },
            {
              title: "Create Assistant Admin",
              description: "Add a new staff account.",
              link: "/superadmin/staff/create",
              icon: "➕",
            },
            {
              title: "Manage Products",
              description: "Manage your store inventory.",
              link: "/admin/products",
              icon: "📦",
            },
            {
              title: "Manage Orders",
              description: "Monitor and process customer orders.",
              link: "/admin/orders",
              icon: "🛒",
            },
            {
              title: "Manage Customers",
              description: "View and manage customer accounts.",
              link: "/admin/customers",
              icon: "👥",
            },
          ].map((item) => (
            <Link
              key={item.title}
              to={item.link}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-md"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-xl">
                  {item.icon}
                </span>

                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-1 text-xs text-slate-500">
                    {item.description}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default SuperAdminDashboard;
