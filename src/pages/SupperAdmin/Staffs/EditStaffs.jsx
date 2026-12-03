
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
    FaArrowLeft,
    FaUserEdit,
    FaUser,
    FaEnvelope,
    FaPhone,
    FaMapMarkerAlt,
    FaCalendarAlt,
    FaShieldAlt,
    FaSave,
    FaToggleOn,
    FaToggleOff,
} from "react-icons/fa";
import { toast } from "react-toastify";

import api from "../../../library/api";

/* ================= PROFILE PERMISSIONS ================= */

const PROFILE_PERMISSIONS = {
    "product-manager": [
        "products:read",
        "products:create",
        "products:update",
        "products:delete",
    ],

    "order-manager": [
        "orders:read",
        "orders:update",
    ],

    "customer-relations-manager": [
        "customers:read",
        "customers:update",
    ],

    custom: [],
};

/* ================= ALL AVAILABLE PERMISSIONS ================= */

const ALL_PERMISSIONS = [
    {
        group: "Products",
        permissions: [
            { value: "products:read", label: "View products" },
            { value: "products:create", label: "Create products" },
            { value: "products:update", label: "Update products" },
            { value: "products:delete", label: "Delete products" },
        ],
    },
    {
        group: "Orders",
        permissions: [
            { value: "orders:read", label: "View orders" },
            { value: "orders:update", label: "Update orders" },
        ],
    },
    {
        group: "Customers",
        permissions: [
            { value: "customers:read", label: "View customers" },
            { value: "customers:update", label: "Update customers" },
        ],
    },
];

/* ================= PROFILE OPTIONS ================= */

const PROFILE_OPTIONS = [
    {
        value: "product-manager",
        label: "Product Manager",
        description: "Manage products and product inventory.",
    },
    {
        value: "order-manager",
        label: "Order Manager",
        description: "View and manage customer orders.",
    },
    {
        value: "customer-relations-manager",
        label: "Customer Relations Manager",
        description: "View and manage customer information.",
    },
    {
        value: "custom",
        label: "Custom Permissions",
        description: "Choose exactly what this Assistant Admin can access.",
    },
];

/* ================= INITIAL FORM ================= */

const initialForm = {
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    country: "",
    address: "",
    dateOfBirth: "",
    gender: "",
    staffProfile: "product-manager",
};

const getDateValue = (date) => {
    if (!date) return "";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "";

    return parsedDate.toISOString().split("T")[0];
};

/* ================= EDIT STAFF COMPONENT ================= */

const EditStaff = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [formData, setFormData] = useState(initialForm);
    const [permissions, setPermissions] = useState([]);
    const [staff, setStaff] = useState(null);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [statusLoading, setStatusLoading] = useState(false);

    /* ================= FETCH STAFF ================= */

    useEffect(() => {
        let cancelled = false;

        const fetchStaff = async () => {
            try {
                setLoading(true);

                const response = await api.get(`/staff/${id}`);

                const staffData = response.data?.data?.staff;

                if (!staffData) {
                    throw new Error("Assistant Admin details were not returned.");
                }

                if (cancelled) return;

                setStaff(staffData);

                setFormData({
                    firstName: staffData.firstName || "",
                    lastName: staffData.lastName || "",
                    email: staffData.email || "",
                    phone: staffData.phone || "",
                    country: staffData.country || "",
                    address: staffData.address || "",
                    dateOfBirth: getDateValue(staffData.dateOfBirth),
                    gender: staffData.gender || "",
                    staffProfile: staffData.staffProfile || "custom",
                });

                setPermissions(
                    Array.isArray(staffData.permissions)
                        ? staffData.permissions
                        : []
                );
            } catch (error) {
                console.error(
                    "Fetch Assistant Admin error:",
                    error.response?.data || error
                );

                if (!cancelled) {
                    toast.error(
                        error.response?.data?.message ||
                        error.message ||
                        "Unable to load Assistant Admin details."
                    );
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        };

        if (id) {
            fetchStaff();
        }

        return () => {
            cancelled = true;
        };
    }, [id]);

    /* ================= HANDLE FORM CHANGES ================= */

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));

        // Automatically assign default permissions
        // when a predefined profile is selected.
        if (name === "staffProfile") {
            setPermissions(PROFILE_PERMISSIONS[value] || []);
        }
    };

    /* ================= HANDLE PERMISSIONS ================= */

    const handlePermissionChange = (permission) => {
        setPermissions((previous) =>
            previous.includes(permission)
                ? previous.filter((item) => item !== permission)
                : [...previous, permission]
        );
    };

    /* ================= SAVE STAFF CHANGES ================= */

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (saving) return;

        if (
            !formData.firstName.trim() ||
            !formData.lastName.trim() ||
            !formData.email.trim() ||
            !formData.phone.trim() ||
            !formData.country.trim() ||
            !formData.address.trim() ||
            !formData.staffProfile
        ) {
            toast.error("Please complete all required fields.");
            return;
        }

        if (
            formData.dateOfBirth &&
            (
                Number.isNaN(new Date(formData.dateOfBirth).getTime()) ||
                new Date(formData.dateOfBirth).getTime() >= Date.now()
            )
        ) {
            toast.error("Please enter a valid date of birth in the past.");
            return;
        }

        if (
            formData.staffProfile === "custom" &&
            permissions.length === 0
        ) {
            toast.error("Select at least one permission.");
            return;
        }

        const payload = {
            firstName: formData.firstName.trim(),
            lastName: formData.lastName.trim(),
            email: formData.email.trim().toLowerCase(),
            phone: formData.phone.trim(),
            country: formData.country.trim(),
            address: formData.address.trim(),
            gender: formData.gender || undefined,
            staffProfile: formData.staffProfile,
        };

        if (formData.dateOfBirth) {
            payload.dateOfBirth = formData.dateOfBirth;
        }

        // Only send individually selected permissions
        // for a custom Assistant Admin profile.
        if (formData.staffProfile === "custom") {
            payload.permissions = permissions;
        }

        try {
            setSaving(true);

            const response = await api.patch(`/staff/${id}`, payload);

            const updatedStaff = response.data?.data?.staff;

            if (updatedStaff) {
                setStaff(updatedStaff);
            }

            toast.success(
                response.data?.message ||
                "Assistant Admin updated successfully."
            );

            navigate("/superadmin/staff");
        } catch (error) {
            console.error(
                "Update Assistant Admin error:",
                error.response?.data || error
            );

            toast.error(
                error.response?.data?.message ||
                "Unable to update Assistant Admin. Please try again."
            );
        } finally {
            setSaving(false);
        }
    };

    /* ================= TOGGLE STAFF STATUS ================= */

    const handleToggleStatus = async () => {
        if (statusLoading || !staff) return;

        const action =
            staff.status === "active" ? "deactivate" : "activate";

        const confirmed = window.confirm(
            `Are you sure you want to ${action} this Assistant Admin?`
        );

        if (!confirmed) return;

        try {
            setStatusLoading(true);

            const response = await api.patch(
                `/staff/${id}/toggle-status`
            );

            const updatedStaff = response.data?.data?.staff;

            if (updatedStaff) {
                setStaff(updatedStaff);
            }

            toast.success(
                response.data?.message ||
                `Assistant Admin ${action}d successfully.`
            );
        } catch (error) {
            console.error(
                "Toggle Assistant Admin status error:",
                error.response?.data || error
            );

            toast.error(
                error.response?.data?.message ||
                "Unable to update Assistant Admin status."
            );
        } finally {
            setStatusLoading(false);
        }
    };

    /* ================= STYLING ================= */

    const inputClass =
        "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

    const labelClass =
        "mb-2 block text-sm font-semibold text-slate-700";

    /* ================= LOADING ================= */

    if (loading) {
        return (
            <div className="flex min-h-[350px] flex-col items-center justify-center gap-4">
                <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />

                <p className="text-sm font-medium text-slate-500">
                    Loading Assistant Admin details...
                </p>
            </div>
        );
    }

    if (!staff) {
        return (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
                <h2 className="text-xl font-bold text-slate-800">
                    Assistant Admin Not Found
                </h2>

                <p className="mt-2 text-sm text-slate-500">
                    This staff account could not be found or loaded.
                </p>

                <Link
                    to="/superadmin/staff"
                    className="mt-5 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
                >
                    <FaArrowLeft />
                    Back to Assistant Admins
                </Link>
            </div>
        );
    }

    /* ================= MAIN PAGE ================= */

    return (
        <div className="mx-auto max-w-5xl space-y-6 pb-10">

            {/* HEADER */}
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <Link
                        to="/superadmin/staff"
                        className="mb-3 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-blue-600"
                    >
                        <FaArrowLeft />
                        Back to Assistant Admins
                    </Link>

                    <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                        Edit Assistant Admin
                    </h1>

                    <p className="mt-1 text-sm text-slate-500">
                        Update staff account details and permissions.
                    </p>
                </div>

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-2xl text-blue-600">
                    <FaUserEdit />
                </div>
            </div>

            {/* STAFF ACCOUNT STATUS */}
            <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div>
                    <h2 className="font-bold text-slate-800">
                        Account Status
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                        Manage whether this Assistant Admin can access the dashboard.
                    </p>

                    <span
                        className={`mt-3 inline-flex rounded-full px-3 py-1 text-xs font-semibold ${staff.status === "active"
                                ? "bg-green-100 text-green-700"
                                : "bg-red-100 text-red-700"
                            }`}
                    >
                        {staff.status === "active" ? "Active" : "Inactive"}
                    </span>
                </div>

                <button
                    type="button"
                    onClick={handleToggleStatus}
                    disabled={statusLoading}
                    className={`inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-60 ${staff.status === "active"
                            ? "bg-red-50 text-red-600 hover:bg-red-100"
                            : "bg-green-50 text-green-700 hover:bg-green-100"
                        }`}
                >
                    {staff.status === "active" ? (
                        <FaToggleOff className="text-lg" />
                    ) : (
                        <FaToggleOn className="text-lg" />
                    )}

                    {statusLoading
                        ? "Updating..."
                        : staff.status === "active"
                            ? "Deactivate Account"
                            : "Activate Account"}
                </button>
            </section>

            {/* EDIT FORM */}
            <form onSubmit={handleSubmit} className="space-y-6">

                {/* PERSONAL INFORMATION */}
                <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
                    <div className="mb-6">
                        <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
                            <FaUser className="text-blue-600" />
                            Personal Information
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            Update the Assistant Admin's personal details.
                        </p>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">

                        <div>
                            <label className={labelClass}>
                                First Name *
                            </label>

                            <input
                                type="text"
                                name="firstName"
                                value={formData.firstName}
                                onChange={handleChange}
                                placeholder="Enter first name"
                                className={inputClass}
                                required
                            />
                        </div>

                        <div>
                            <label className={labelClass}>
                                Last Name *
                            </label>

                            <input
                                type="text"
                                name="lastName"
                                value={formData.lastName}
                                onChange={handleChange}
                                placeholder="Enter last name"
                                className={inputClass}
                                required
                            />
                        </div>

                        <div>
                            <label className={labelClass}>
                                Email Address *
                            </label>

                            <div className="relative">
                                <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="staff@example.com"
                                    className={`${inputClass} pl-11`}
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <label className={labelClass}>
                                Phone Number *
                            </label>

                            <div className="relative">
                                <FaPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

                                <input
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    placeholder="+234..."
                                    className={`${inputClass} pl-11`}
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <label className={labelClass}>
                                Date of Birth
                            </label>

                            <div className="relative">
                                <FaCalendarAlt className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

                                <input
                                    type="date"
                                    name="dateOfBirth"
                                    value={formData.dateOfBirth}
                                    onChange={handleChange}
                                    max={new Date().toISOString().split("T")[0]}
                                    className={`${inputClass} pl-11`}
                                />
                            </div>
                        </div>

                        <div>
                            <label className={labelClass}>
                                Gender
                            </label>

                            <select
                                name="gender"
                                value={formData.gender}
                                onChange={handleChange}
                                className={inputClass}
                            >
                                <option value="">Select gender (optional)</option>
                                <option value="male">Male</option>
                                <option value="female">Female</option>
                                <option value="other">Other</option>
                            </select>
                        </div>

                        <div>
                            <label className={labelClass}>
                                Country *
                            </label>

                            <input
                                type="text"
                                name="country"
                                value={formData.country}
                                onChange={handleChange}
                                placeholder="Country"
                                className={inputClass}
                                required
                            />
                        </div>

                        <div>
                            <label className={labelClass}>
                                Residential Address *
                            </label>

                            <div className="relative">
                                <FaMapMarkerAlt className="absolute left-4 top-4 text-slate-400" />

                                <input
                                    type="text"
                                    name="address"
                                    value={formData.address}
                                    onChange={handleChange}
                                    placeholder="Enter residential address"
                                    className={`${inputClass} pl-11`}
                                    required
                                />
                            </div>
                        </div>

                    </div>
                </section>

                {/* ACCOUNT INFORMATION */}
                <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
                    <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-slate-900">
                        <FaUserEdit className="text-blue-600" />
                        Account Information
                    </h2>

                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="rounded-xl bg-slate-50 p-4">
                            <p className="text-xs font-medium text-slate-500">
                                Staff ID
                            </p>

                            <p className="mt-1 break-all text-sm font-semibold text-slate-800">
                                {staff._id}
                            </p>
                        </div>

                        <div className="rounded-xl bg-slate-50 p-4">
                            <p className="text-xs font-medium text-slate-500">
                                Staff Slot
                            </p>

                            <p className="mt-1 text-sm font-semibold text-slate-800">
                                Assistant Admin {staff.staffSlot || "N/A"}
                            </p>
                        </div>

                        <div className="rounded-xl bg-slate-50 p-4">
                            <p className="text-xs font-medium text-slate-500">
                                Account Created
                            </p>

                            <p className="mt-1 text-sm font-semibold text-slate-800">
                                {staff.createdAt
                                    ? new Date(staff.createdAt).toLocaleDateString()
                                    : "N/A"}
                            </p>
                        </div>

                        <div className="rounded-xl bg-slate-50 p-4">
                            <p className="text-xs font-medium text-slate-500">
                                Last Updated
                            </p>

                            <p className="mt-1 text-sm font-semibold text-slate-800">
                                {staff.updatedAt
                                    ? new Date(staff.updatedAt).toLocaleDateString()
                                    : "N/A"}
                            </p>
                        </div>
                    </div>
                </section>

                {/* ROLE AND PERMISSIONS */}
                <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">

                    <div className="mb-6">
                        <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
                            <FaShieldAlt className="text-blue-600" />
                            Role and Permissions
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            Change the Assistant Admin's profile and access permissions.
                        </p>
                    </div>

                    {/* PROFILE OPTIONS */}
                    <div className="grid gap-3 sm:grid-cols-2">
                        {PROFILE_OPTIONS.map((profile) => (
                            <label
                                key={profile.value}
                                className={`cursor-pointer rounded-xl border p-4 transition ${formData.staffProfile === profile.value
                                        ? "border-blue-500 bg-blue-50 ring-1 ring-blue-500"
                                        : "border-slate-200 hover:border-blue-300"
                                    }`}
                            >
                                <div className="flex items-start gap-3">

                                    <input
                                        type="radio"
                                        name="staffProfile"
                                        value={profile.value}
                                        checked={
                                            formData.staffProfile === profile.value
                                        }
                                        onChange={handleChange}
                                        className="mt-1 h-4 w-4 accent-blue-600"
                                    />

                                    <div>
                                        <p className="font-semibold text-slate-900">
                                            {profile.label}
                                        </p>

                                        <p className="mt-1 text-sm text-slate-500">
                                            {profile.description}
                                        </p>
                                    </div>

                                </div>
                            </label>
                        ))}
                    </div>

                    {/* ASSIGNED PERMISSIONS */}
                    <div className="mt-6 rounded-xl bg-slate-50 p-4 sm:p-5">

                        <h3 className="mb-3 font-semibold text-slate-800">
                            Assigned Permissions
                        </h3>

                        {formData.staffProfile !== "custom" ? (
                            <div className="flex flex-wrap gap-2">
                                {permissions.map((permission) => (
                                    <span
                                        key={permission}
                                        className="rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-700"
                                    >
                                        {permission}
                                    </span>
                                ))}
                            </div>
                        ) : (
                            <div className="space-y-5">

                                {ALL_PERMISSIONS.map((group) => (
                                    <div key={group.group}>

                                        <h4 className="mb-3 text-sm font-bold text-slate-700">
                                            {group.group}
                                        </h4>

                                        <div className="grid gap-3 sm:grid-cols-2">
                                            {group.permissions.map((permission) => (
                                                <label
                                                    key={permission.value}
                                                    className="flex cursor-pointer items-center gap-3 text-sm text-slate-600"
                                                >
                                                    <input
                                                        type="checkbox"
                                                        checked={permissions.includes(
                                                            permission.value
                                                        )}
                                                        onChange={() =>
                                                            handlePermissionChange(
                                                                permission.value
                                                            )
                                                        }
                                                        className="h-4 w-4 accent-blue-600"
                                                    />

                                                    {permission.label}
                                                </label>
                                            ))}
                                        </div>

                                    </div>
                                ))}

                                <p className="text-xs text-slate-500">
                                    Selected permissions: {permissions.length}
                                </p>

                            </div>
                        )}
                    </div>
                </section>

                {/* FORM ACTIONS */}
                <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">

                    <Link
                        to="/superadmin/staff"
                        className="rounded-xl border border-slate-200 px-6 py-3 text-center text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
                    >
                        Cancel
                    </Link>

                    <button
                        type="submit"
                        disabled={saving}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:from-blue-700 hover:to-cyan-600 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        <FaSave />

                        {saving ? "Saving Changes..." : "Save Changes"}
                    </button>

                </div>

            </form>
        </div>
    );
};

export default EditStaff;
