
import { useEffect, useMemo, useState } from "react";
import {
    FaUserPlus,
    FaUsersCog,
    FaSearch,
    FaEdit,
    FaUserCheck,
    FaUserTimes,
    FaSync,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

import api from "../../../library/api";

import {
    extractStaffList,
    getStaffName,
    getStaffProfileName,
    isStaffActive,
} from "./StaffUtils";

const StaffList = () => {
    const [staff, setStaff] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("all");

    /* =========================================
       FETCH STAFF
    ========================================= */

    const fetchStaff = async (showLoader = true) => {
        try {
            if (showLoader) {
                setLoading(true);
            } else {
                setRefreshing(true);
            }

            const res = await api.get("/staff");

            setStaff(extractStaffList(res.data));
        } catch (err) {
            toast.error(
                err.response?.data?.message ||
                "Failed to load Assistant Admin accounts."
            );
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        fetchStaff();
    }, []);

    /* =========================================
       FILTER STAFF
    ========================================= */

    const filteredStaff = useMemo(() => {
        return staff.filter((member) => {
            const name = getStaffName(member).toLowerCase();
            const email = String(member.email || "").toLowerCase();

            const searchMatch =
                name.includes(search.toLowerCase()) ||
                email.includes(search.toLowerCase());

            const active = isStaffActive(member);

            const statusMatch =
                filter === "all" ||
                (filter === "active" && active) ||
                (filter === "inactive" && !active);

            return searchMatch && statusMatch;
        });
    }, [staff, search, filter]);

    /* =========================================
       TOGGLE STAFF STATUS
    ========================================= */

    const handleToggleStatus = async (member) => {
        const memberName = getStaffName(member);

        const action = isStaffActive(member)
            ? "deactivate"
            : "activate";

        const confirmed = window.confirm(
            `Are you sure you want to ${action} ${memberName}?`
        );

        if (!confirmed) return;

        try {
            await api.patch(
                `/staff/${member._id}/toggle-status`
            );

            toast.success(
                `${memberName} has been ${action}d successfully.`
            );

            await fetchStaff(false);
        } catch (err) {
            toast.error(
                err.response?.data?.message ||
                `Failed to ${action} Assistant Admin.`
            );
        }
    };

    return (
        <div className="space-y-6">

            {/* HEADER */}

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <p className="text-sm font-semibold text-blue-600">
                        Super Admin / Staff
                    </p>

                    <h1 className="mt-1 text-2xl sm:text-3xl font-black text-slate-900">
                        Assistant Admins
                    </h1>

                    <p className="mt-2 text-sm text-slate-500">
                        Manage staff accounts and permissions.
                    </p>
                </div>

                <Link
                    to="/superadmin/staff/create"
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
                    Create Assistant Admin
                </Link>
            </div>

            {/* SUMMARY */}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

                <div className="bg-white border border-slate-200 rounded-2xl p-5">
                    <p className="text-sm text-slate-500">
                        Total Staff
                    </p>

                    <h2 className="mt-2 text-2xl font-black text-slate-900">
                        {staff.length} / 3
                    </h2>
                </div>

                <div className="bg-white border border-slate-200 rounded-2xl p-5">
                    <p className="text-sm text-slate-500">
                        Active
                    </p>

                    <h2 className="mt-2 text-2xl font-black text-emerald-600">
                        {staff.filter(isStaffActive).length}
                    </h2>
                </div>

                <div className="bg-white border border-slate-200 rounded-2xl p-5">
                    <p className="text-sm text-slate-500">
                        Inactive
                    </p>

                    <h2 className="mt-2 text-2xl font-black text-red-600">
                        {staff.filter((member) => !isStaffActive(member)).length}
                    </h2>
                </div>

            </div>

            {/* STAFF TABLE */}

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
                            onClick={() => fetchStaff(false)}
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
                        Loading Assistant Admin accounts...
                    </div>
                ) : filteredStaff.length === 0 ? (
                    <div className="p-10 text-center">
                        <FaUsersCog className="mx-auto text-3xl text-slate-300" />

                        <h3 className="mt-3 font-bold text-slate-700">
                            No Assistant Admins found
                        </h3>

                        <p className="mt-1 text-sm text-slate-500">
                            Try another search or create a new account.
                        </p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[850px] text-left">

                            <thead className="bg-slate-50 border-b border-slate-100">
                                <tr>
                                    <th className="px-5 py-4 text-xs uppercase tracking-wider text-slate-500">
                                        Staff
                                    </th>

                                    <th className="px-5 py-4 text-xs uppercase tracking-wider text-slate-500">
                                        Profile
                                    </th>

                                    <th className="px-5 py-4 text-xs uppercase tracking-wider text-slate-500">
                                        Permissions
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
                                {filteredStaff.map((member) => {
                                    const active = isStaffActive(member);

                                    return (
                                        <tr
                                            key={member._id}
                                            className="hover:bg-slate-50/70 transition"
                                        >

                                            {/* STAFF */}

                                            <td className="px-5 py-4">
                                                <p className="font-bold text-slate-800">
                                                    {getStaffName(member)}
                                                </p>

                                                <p className="mt-1 text-sm text-slate-500">
                                                    {member.email}
                                                </p>
                                            </td>

                                            {/* PROFILE */}

                                            <td className="px-5 py-4">
                                                <span className="text-sm font-semibold text-slate-700">
                                                    {getStaffProfileName(member.staffProfile)}
                                                </span>
                                            </td>

                                            {/* PERMISSIONS */}

                                            <td className="px-5 py-4">
                                                <div className="flex flex-wrap gap-1 max-w-xs">
                                                    {(member.permissions || []).length > 0 ? (
                                                        member.permissions.map((permission) => (
                                                            <span
                                                                key={permission}
                                                                className="
                                  px-2 py-1 rounded-md
                                  bg-blue-50 text-blue-700
                                  text-[10px] font-semibold
                                "
                                                            >
                                                                {permission}
                                                            </span>
                                                        ))
                                                    ) : (
                                                        <span className="text-xs text-slate-400">
                                                            No permissions assigned
                                                        </span>
                                                    )}
                                                </div>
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
                                                        to={`/superadmin/staff/${member._id}`}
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
                                                        onClick={() => handleToggleStatus(member)}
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

export default StaffList;
