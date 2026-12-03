import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import {
    FaArrowLeft,
    FaUserPlus,
    FaUser,
    FaEnvelope,
    FaLock,
    FaPhone,
    FaMapMarkerAlt,
    FaCalendarAlt,
    FaShieldAlt,
} from "react-icons/fa";

import api from "../../../library/api";

const PROFILE_PERMISSIONS = {
    "product-manager": [
        "products:read",
        "products:create",
        "products:update",
        "products:delete",
    ],
    "order-manager": ["orders:read", "orders:update"],
    "customer-relations-manager": [
        "customers:read",
        "customers:update",
    ],
    custom: [],
};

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

const initialForm = {
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    passwordConfirm: "",
    phone: "",
    country: "Nigeria",
    address: "",
    dateOfBirth: "",
    gender: "",
    staffProfile: "product-manager",
};

const CreateStaff = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState(initialForm);
    const [permissions, setPermissions] = useState(
        PROFILE_PERMISSIONS["product-manager"],
    );
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));

        if (name === "staffProfile") {
            setPermissions(PROFILE_PERMISSIONS[value] || []);
        }
    };

    const handlePermissionChange = (permission) => {
        setPermissions((previous) =>
            previous.includes(permission)
                ? previous.filter((item) => item !== permission)
                : [...previous, permission],
        );
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (loading) return;

        if (
            !formData.firstName.trim() ||
            !formData.lastName.trim() ||
            !formData.email.trim() ||
            !formData.password ||
            !formData.passwordConfirm ||
            !formData.phone.trim() ||
            !formData.country.trim() ||
            !formData.address.trim() ||
            !formData.dateOfBirth ||
            !formData.staffProfile
        ) {
            toast.error("Please complete all required fields.");
            return;
        }

        if (formData.password.length < 8) {
            toast.error("Password must be at least 8 characters.");
            return;
        }

        if (formData.password !== formData.passwordConfirm) {
            toast.error("Passwords do not match.");
            return;
        }

        if (
            new Date(formData.dateOfBirth).getTime() >= Date.now() ||
            Number.isNaN(new Date(formData.dateOfBirth).getTime())
        ) {
            toast.error("Please enter a valid date of birth in the past.");
            return;
        }

        if (formData.staffProfile === "custom" && permissions.length === 0) {
            toast.error("Select at least one permission.");
            return;
        }

        const payload = {
            firstName: formData.firstName.trim(),
            lastName: formData.lastName.trim(),
            email: formData.email.trim().toLowerCase(),
            password: formData.password,
            passwordConfirm: formData.passwordConfirm,
            phone: formData.phone.trim(),
            country: formData.country.trim(),
            address: formData.address.trim(),
            dateOfBirth: formData.dateOfBirth,
            gender: formData.gender || undefined,
            staffProfile: formData.staffProfile,
            permissions:
                formData.staffProfile === "custom" ? permissions : undefined,
        };

        try {
            setLoading(true);

            const response = await api.post("/staff", payload);

            toast.success(
                response.data?.message || "Assistant Admin created successfully.",
            );

            navigate("/superadmin/staff");
        } catch (error) {
            console.error(
                "Create Assistant Admin error:",
                error.response?.data || error,
            );

            toast.error(
                error.response?.data?.message ||
                "Unable to create Assistant Admin. Please try again.",
            );
        } finally {
            setLoading(false);
        }
    };

    const inputClass =
        "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

    const labelClass =
        "mb-2 block text-sm font-semibold text-slate-700";

    return (
        <div className="mx-auto max-w-5xl space-y-6 pb-10">
            {/* Header */}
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
                        Create Assistant Admin
                    </h1>

                    <p className="mt-1 text-sm text-slate-500">
                        Create an account and assign its access permissions.
                    </p>
                </div>

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-2xl text-blue-600">
                    <FaUserPlus />
                </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                {/* Personal Information */}
                <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
                    <div className="mb-6">
                        <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
                            <FaUser className="text-blue-600" />
                            Personal Information
                        </h2>
                        <p className="mt-1 text-sm text-slate-500">
                            Enter the Assistant Admin's personal details.
                        </p>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                        <div>
                            <label className={labelClass}>First Name *</label>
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
                            <label className={labelClass}>Last Name *</label>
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
                            <label className={labelClass}>Email Address *</label>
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
                            <label className={labelClass}>Phone Number *</label>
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
                            <label className={labelClass}>Date of Birth *</label>
                            <div className="relative">
                                <FaCalendarAlt className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                                <input
                                    type="date"
                                    name="dateOfBirth"
                                    value={formData.dateOfBirth}
                                    onChange={handleChange}
                                    max={new Date().toISOString().split("T")[0]}
                                    className={`${inputClass} pl-11`}
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <label className={labelClass}>Gender</label>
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
                            <label className={labelClass}>Country *</label>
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
                            <label className={labelClass}>Residential Address *</label>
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

                {/* Account Security */}
                <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
                    <div className="mb-6">
                        <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
                            <FaLock className="text-blue-600" />
                            Account Security
                        </h2>
                        <p className="mt-1 text-sm text-slate-500">
                            Set the login password for this account.
                        </p>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                        <div>
                            <label className={labelClass}>Password *</label>
                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Minimum 8 characters"
                                className={inputClass}
                                minLength={8}
                                autoComplete="new-password"
                                required
                            />
                        </div>

                        <div>
                            <label className={labelClass}>Confirm Password *</label>
                            <input
                                type={showPassword ? "text" : "password"}
                                name="passwordConfirm"
                                value={formData.passwordConfirm}
                                onChange={handleChange}
                                placeholder="Enter password again"
                                className={inputClass}
                                minLength={8}
                                autoComplete="new-password"
                                required
                            />
                        </div>
                    </div>

                    <label className="mt-4 inline-flex cursor-pointer items-center gap-2 text-sm text-slate-600">
                        <input
                            type="checkbox"
                            checked={showPassword}
                            onChange={(e) => setShowPassword(e.target.checked)}
                            className="h-4 w-4 accent-blue-600"
                        />
                        Show passwords
                    </label>
                </section>

                {/* Role and Permissions */}
                <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
                    <div className="mb-6">
                        <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
                            <FaShieldAlt className="text-blue-600" />
                            Role and Permissions
                        </h2>
                        <p className="mt-1 text-sm text-slate-500">
                            Choose the responsibilities and access level for this staff
                            account.
                        </p>
                    </div>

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
                                        checked={formData.staffProfile === profile.value}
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
                                                        checked={permissions.includes(permission.value)}
                                                        onChange={() =>
                                                            handlePermissionChange(permission.value)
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

                {/* Actions */}
                <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
                    <Link
                        to="/superadmin/staff"
                        className="rounded-xl border border-slate-200 px-6 py-3 text-center text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
                    >
                        Cancel
                    </Link>

                    <button
                        type="submit"
                        disabled={loading}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:from-blue-700 hover:to-cyan-600 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        <FaUserPlus />
                        {loading ? "Creating Account..." : "Create Assistant Admin"}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default CreateStaff;
