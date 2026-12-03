
import { useEffect, useMemo, useState } from "react";
import {
    FaUsers,
    FaUserPlus,
    FaSearch,
    FaEdit,
    FaUserCheck,
    FaUserTimes,
    FaTrash,
    FaSync,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

import api from "../../../library/api";

const getAdminName = (admin) => {
    return `${admin?.firstName || ""} ${admin?.lastName || ""}`.trim() || "Unnamed Admin";
};

const isAdminActive = (admin) => {
    return String(admin?.status || "active").toLowerCase() === "active";
};

const AdminList = () => {
    const [admins, setAdmins] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("all");

    /* =========================================
       FETCH ADMIN ACCOUNTS
    ========================================= */

    const fetchAdmins = async (showLoader = true) => {
        try {
            if (showLoader) {
                setLoading(true);
            } else {
                setRefreshing(true);
            }

            const res = await api.get("/admin-accounts");

            const adminList = res.data?.data?.admins;

            setAdmins(Array.isArray(adminList) ? adminList : []);
        } catch (err) {
            toast.error(
                err.response?.data?.message ||
                "Failed to load Admin accounts."
            );
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        fetchAdmins();
    }, []);

    /* =========================================
       FILTER ADMIN ACCOUNTS
    ========================================= */

    const filteredAdmins = useMemo(() => {
        return admins.filter((admin) => {
            const name = getAdminName(admin).toLowerCase();
            const email = String(admin.email || "").toLowerCase();
            const searchTerm = search.toLowerCase();

            const searchMatch =
                name.includes(searchTerm) || email.includes(searchTerm);

            const active = isAdminActive(admin);

            const statusMatch =
                filter === "all" ||
                (filter === "active" && active) ||
                (filter === "inactive" && !active);

            return searchMatch && statusMatch;
        });
    }, [admins, search, filter]);

    /* =========================================
       TOGGLE ADMIN STATUS
    ========================================= */

    const handleToggleStatus = async (admin) => {
        const adminName = getAdminName(admin);
        const action = isAdminActive(admin) ? "deactivate" : "activate";

        const confirmed = window.confirm(
            `Are you sure you want to ${action} ${adminName}?`
        );

        if (!confirmed) return;

        try {
            await api.patch(
                `/admin-accounts/${admin._id}/toggle-status`
            );

            toast.success(
                `${adminName} has been ${action}d successfully.`
            );

            await fetchAdmins(false);
        } catch (err) {
            toast.error(
                err.response?.data?.message ||
                `Failed to ${action} Admin account.`
            );
        }
    };

    /* =========================================
       DELETE ADMIN ACCOUNT
    ========================================= */

    const handleDeleteAdmin = async (admin) => {
        const adminName = getAdminName(admin);

        const confirmed = window.confirm(
            `Are you sure you want to permanently delete ${adminName}'s Admin account? This action cannot be undone.`
        );

        if (!confirmed) return;

        try {
            await api.delete(`/admin-accounts/${admin._id}`);

            toast.success(`${adminName}'s account has been deleted.`);

            await fetchAdmins(false);
        } catch (err) {
            toast.error(
                err.response?.data?.message ||
                "Failed to delete Admin account."
            );
        }
    };

    /* =========================================
       SUMMARY
    ========================================= */

    const activeCount = admins.filter(isAdminActive).length;
    const inactiveCount = admins.length - activeCount;

    return (
        <div className="space-y-6">

            {/* HEADER */}

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <p className="text-sm font-semibold text-blue-600">
                        Super Admin / Admin Management
                    </p>

                    <h1 className="mt-1 text-2xl sm:text-3xl font-black text-slate-900">
                        Admin Accounts
                    </h1>

                    <p className="mt-2 text-sm text-slate-500">
                        Create and manage regular Admin accounts.
                    </p>
                </div>

                <Link
                    to="/superadmin/admins/create"
                    className="
            inline-flex items-center justify-center gap-2
            px-5 py-3 rounded-xl
            bg-gradient-to-r from-blue-600 to-cyan-500
            text-white text-sm font-bold
            shadow-lg shadow-blue-500/20
            hover:opacity-90 transition
          "
                >
                    <FaUserPlus />
                    Create Admin
                </Link>
            </div>

            {/* SUMMARY */}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

                <div className="bg-white border border-slate-200 rounded-2xl p-5">
                    <p className="text-sm text-slate-500">Total Admins</p>

                    <h2 className="mt-2 text-2xl font-black text-slate-900">
                        {admins.length}
                    </h2>
                </div>

                <div className="bg-white border border-slate-200 rounded-2xl p-5">
                    <p className="text-sm text-slate-500">Active</p>

                    <h2 className="mt-2 text-2xl font-black text-emerald-600">
                        {activeCount}
                    </h2>
                </div>

                <div className="bg-white border border-slate-200 rounded-2xl p-5">
                    <p className="text-sm text-slate-500">Inactive</p>

                    <h2 className="mt-2 text-2xl font-black text-red-600">
                        {inactiveCount}
                    </h2>
                </div>

            </div>

            {/* ADMIN TABLE */}

            <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">

                {/* FILTERS */}

                <div className="p-5 border-b border-slate-100">
                    <div className="flex flex-col lg:flex-row gap-3">

                        <div className="relative flex-1">
                            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search by name or email..."
                                className="
                  w-full pl-11 pr-4 py-3
                  rounded-xl border border-slate-200
                  bg-slate-50 text-sm outline-none
                  focus:border-blue-400 focus:bg-white
                  transition
                "
                            />
                        </div>

                        <select
                            value={filter}
                            onChange={(e) => setFilter(e.target.value)}
                            className="
                px-4 py-3 rounded-xl
                border border-slate-200
                bg-white text-sm font-medium
                outline-none focus:border-blue-400
              "
                        >
                            <option value="all">All Accounts</option>
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                        </select>

                        <button
                            type="button"
                            onClick={() => fetchAdmins(false)}
                            disabled={refreshing}
                            className="
                inline-flex items-center justify-center gap-2
                px-4 py-3 rounded-xl
                border border-slate-200
                text-slate-600 text-sm font-semibold
                hover:bg-slate-50 transition
                disabled:opacity-50
              "
                        >
                            <FaSync className={refreshing ? "animate-spin" : ""} />
                            Refresh
                        </button>

                    </div>
                </div>

                {/* CONTENT */}

                {loading ? (
                    <div className="p-10 text-center text-sm text-slate-500">
                        Loading Admin accounts...
                    </div>
                ) : filteredAdmins.length === 0 ? (
                    <div className="p-10 text-center">
                        <FaUsers className="mx-auto text-3xl text-slate-300" />

                        <h3 className="mt-3 font-bold text-slate-700">
                            No Admin accounts found
                        </h3>

                        <p className="mt-1 text-sm text-slate-500">
                            Try another search or create a new Admin account.
                        </p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[850px] text-left">

                            <thead className="bg-slate-50 border-b border-slate-100">
                                <tr>
                                    <th className="px-5 py-4 text-xs uppercase tracking-wider text-slate-500">
                                        Admin
                                    </th>

                                    <th className="px-5 py-4 text-xs uppercase tracking-wider text-slate-500">
                                        Phone
                                    </th>

                                    <th className="px-5 py-4 text-xs uppercase tracking-wider text-slate-500">
                                        Date Created
                                    </th>

                                    <th className="px-5 py-4 text-xs uppercase tracking-wider text-slate-500">
                                        Status
                                    </th>

                                    <th className="px-5 py-4 text-xs uppercase tracking-wider text-slate-500">
                                        Actions
                                    </th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-slate-100">
                                {filteredAdmins.map((admin) => {
                                    const active = isAdminActive(admin);

                                    return (
                                        <tr
                                            key={admin._id}
                                            className="hover:bg-slate-50/70 transition"
                                        >

                                            {/* ADMIN */}

                                            <td className="px-5 py-4">
                                                <p className="font-bold text-slate-800">
                                                    {getAdminName(admin)}
                                                </p>

                                                <p className="mt-1 text-sm text-slate-500">
                                                    {admin.email}
                                                </p>
                                            </td>

                                            {/* PHONE */}

                                            <td className="px-5 py-4 text-sm text-slate-600">
                                                {admin.phone || "Not provided"}
                                            </td>

                                            {/* DATE CREATED */}

                                            <td className="px-5 py-4 text-sm text-slate-600">
                                                {admin.createdAt
                                                    ? new Date(admin.createdAt).toLocaleDateString()
                                                    : "Not available"}
                                            </td>

                                            {/* STATUS */}

                                            <td className="px-5 py-4">
                                                <span
                                                    className={`
                            inline-flex px-3 py-1
                            rounded-full text-xs font-bold
                            ${active
                                                            ? "bg-emerald-50 text-emerald-700"
                                                            : "bg-red-50 text-red-700"
                                                        }
                          `}
                                                >
                                                    {active ? "Active" : "Inactive"}
                                                </span>
                                            </td>

                                            {/* ACTIONS */}

                                            <td className="px-5 py-4">
                                                <div className="flex items-center gap-2">

                                                    <Link
                                                        to={`/superadmin/admins/${admin._id}`}
                                                        className="
                              inline-flex items-center gap-2
                              px-3 py-2 rounded-lg
                              bg-blue-50 text-blue-600
                              text-xs font-bold
                              hover:bg-blue-100 transition
                            "
                                                    >
                                                        <FaEdit />
                                                        Edit
                                                    </Link>

                                                    <button
                                                        type="button"
                                                        onClick={() => handleToggleStatus(admin)}
                                                        className={`
                              inline-flex items-center gap-2
                              px-3 py-2 rounded-lg
                              text-xs font-bold transition
                              ${active
                                                                ? "bg-red-50 text-red-600 hover:bg-red-100"
                                                                : "bg-emerald-50 text-emerald-600 hover:bg-emerald-100"
                                                            }
                            `}
                                                    >
                                                        {active ? <FaUserTimes /> : <FaUserCheck />}
                                                        {active ? "Deactivate" : "Activate"}
                                                    </button>

                                                    <button
                                                        type="button"
                                                        onClick={() => handleDeleteAdmin(admin)}
                                                        className="
                              inline-flex items-center gap-2
                              px-3 py-2 rounded-lg
                              bg-red-50 text-red-600
                              text-xs font-bold
                              hover:bg-red-100 transition
                            "
                                                    >
                                                        <FaTrash />
                                                        Delete
                                                    </button>

                                                </div>
                                            </td>

                                        </tr>
                                    );
                                })}
                            </tbody>

                        </table>
                    </div>
                )}

            </div>

        </div>
    );
};

export default AdminList;
