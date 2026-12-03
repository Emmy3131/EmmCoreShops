
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import {
    FaArrowLeft,
    FaUserPlus,
    FaEye,
    FaEyeSlash,
    FaShieldAlt,
} from "react-icons/fa";

import api from "../../../library/api";

const initialForm = {
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    country: "",
    address: "",
    dateOfBirth: "",
    gender: "",
    password: "",
    passwordConfirm: "",
};

const CreateAdmin = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState(initialForm);
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    /* =========================================
       HANDLE INPUT CHANGE
    ========================================= */

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    /* =========================================
       VALIDATE FORM
    ========================================= */

    const validateForm = () => {
        const requiredFields = [
            ["firstName", "First name"],
            ["lastName", "Last name"],
            ["email", "Email address"],
            ["phone", "Phone number"],
            ["country", "Country"],
            ["address", "Address"],
            ["dateOfBirth", "Date of birth"],
            ["password", "Password"],
            ["passwordConfirm", "Confirm password"],
        ];

        for (const [field, label] of requiredFields) {
            if (!String(formData[field] || "").trim()) {
                toast.error(`${label} is required.`);
                return false;
            }
        }

        if (formData.password.length < 8) {
            toast.error("Password must contain at least 8 characters.");
            return false;
        }

        if (formData.password !== formData.passwordConfirm) {
            toast.error("Passwords do not match.");
            return false;
        }

        if (new Date(formData.dateOfBirth) >= new Date()) {
            toast.error("Date of birth must be in the past.");
            return false;
        }

        return true;
    };

    /* =========================================
       CREATE ADMIN
    ========================================= */

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) return;

        try {
            setLoading(true);

            const payload = {
                ...formData,
                firstName: formData.firstName.trim(),
                lastName: formData.lastName.trim(),
                email: formData.email.trim().toLowerCase(),
                phone: formData.phone.trim(),
                country: formData.country.trim(),
                address: formData.address.trim(),
                gender: formData.gender || undefined,
            };

            const res = await api.post("/admin-accounts", payload);

            const createdAdmin = res.data?.data?.admin;

            toast.success(
                createdAdmin
                    ? `${createdAdmin.firstName} ${createdAdmin.lastName} created successfully.`
                    : "Admin account created successfully."
            );

            setFormData(initialForm);

            navigate("/superadmin/admins");
        } catch (err) {
            toast.error(
                err.response?.data?.message ||
                "Failed to create Admin account."
            );
        } finally {
            setLoading(false);
        }
    };

    /* =========================================
       INPUT STYLES
    ========================================= */

    const inputClass = `
    w-full px-4 py-3 rounded-xl
    border border-slate-200 bg-slate-50
    text-sm text-slate-800 outline-none
    focus:border-blue-400 focus:bg-white
    transition
  `;

    const labelClass = "block mb-2 text-sm font-semibold text-slate-700";

    return (
        <div className="max-w-5xl mx-auto space-y-6">

            {/* HEADER */}

            <div className="flex items-center gap-4">
                <Link
                    to="/superadmin/admins"
                    className="
            flex items-center justify-center
            w-11 h-11 rounded-xl
            bg-white border border-slate-200
            text-slate-600 hover:text-blue-600
            hover:border-blue-200 transition
          "
                    aria-label="Back to Admin accounts"
                >
                    <FaArrowLeft />
                </Link>

                <div>
                    <p className="text-sm font-semibold text-blue-600">
                        Super Admin / Admin Management
                    </p>

                    <h1 className="mt-1 text-2xl sm:text-3xl font-black text-slate-900">
                        Create Admin Account
                    </h1>

                    <p className="mt-1 text-sm text-slate-500">
                        Add a new regular Admin to your EmmCoreShops team.
                    </p>
                </div>
            </div>

            {/* INFORMATION */}

            <div className="flex items-start gap-3 p-4 rounded-2xl border border-blue-100 bg-blue-50">
                <FaShieldAlt className="mt-1 text-blue-600" />

                <div>
                    <h3 className="text-sm font-bold text-blue-900">
                        Admin Account Access
                    </h3>

                    <p className="mt-1 text-sm text-blue-700">
                        This form creates a regular Admin account. Admin accounts
                        are separate from Assistant Admin accounts and are not
                        subject to the three-account Assistant Admin limit.
                    </p>
                </div>
            </div>

            {/* FORM */}

            <form
                onSubmit={handleSubmit}
                className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden"
            >

                {/* PERSONAL INFORMATION */}

                <div className="p-5 sm:p-7 border-b border-slate-100">
                    <h2 className="text-lg font-bold text-slate-900">
                        Personal Information
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                        Enter the new Admin's personal details.
                    </p>

                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5">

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
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="admin@example.com"
                                className={inputClass}
                                required
                            />
                        </div>

                        <div>
                            <label className={labelClass}>Phone Number *</label>
                            <input
                                type="tel"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                placeholder="Enter phone number"
                                className={inputClass}
                                required
                            />
                        </div>

                        <div>
                            <label className={labelClass}>Country *</label>
                            <input
                                type="text"
                                name="country"
                                value={formData.country}
                                onChange={handleChange}
                                placeholder="Enter country"
                                className={inputClass}
                                required
                            />
                        </div>

                        <div>
                            <label className={labelClass}>Date of Birth *</label>
                            <input
                                type="date"
                                name="dateOfBirth"
                                value={formData.dateOfBirth}
                                onChange={handleChange}
                                max={new Date().toISOString().split("T")[0]}
                                className={inputClass}
                                required
                            />
                        </div>

                        <div>
                            <label className={labelClass}>Gender</label>
                            <select
                                name="gender"
                                value={formData.gender}
                                onChange={handleChange}
                                className={inputClass}
                            >
                                <option value="">Select gender</option>
                                <option value="male">Male</option>
                                <option value="female">Female</option>
                                <option value="other">Other</option>
                            </select>
                        </div>

                        <div className="sm:col-span-2">
                            <label className={labelClass}>Residential Address *</label>
                            <textarea
                                name="address"
                                value={formData.address}
                                onChange={handleChange}
                                placeholder="Enter complete address"
                                rows={3}
                                className={`${inputClass} resize-y`}
                                required
                            />
                        </div>

                    </div>
                </div>

                {/* LOGIN INFORMATION */}

                <div className="p-5 sm:p-7 border-b border-slate-100">
                    <h2 className="text-lg font-bold text-slate-900">
                        Login Information
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                        Set the login password for this Admin account.
                    </p>

                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5">

                        {/* PASSWORD */}

                        <div>
                            <label className={labelClass}>Password *</label>

                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="Minimum 8 characters"
                                    className={`${inputClass} pr-12`}
                                    minLength={8}
                                    required
                                    autoComplete="new-password"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword((prev) => !prev)}
                                    className="
                    absolute right-4 top-1/2
                    -translate-y-1/2 text-slate-400
                    hover:text-blue-600
                  "
                                    aria-label={showPassword ? "Hide password" : "Show password"}
                                >
                                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                                </button>
                            </div>
                        </div>

                        {/* CONFIRM PASSWORD */}

                        <div>
                            <label className={labelClass}>Confirm Password *</label>

                            <div className="relative">
                                <input
                                    type={showConfirmPassword ? "text" : "password"}
                                    name="passwordConfirm"
                                    value={formData.passwordConfirm}
                                    onChange={handleChange}
                                    placeholder="Confirm password"
                                    className={`${inputClass} pr-12`}
                                    required
                                    autoComplete="new-password"
                                />

                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowConfirmPassword((prev) => !prev)
                                    }
                                    className="
                    absolute right-4 top-1/2
                    -translate-y-1/2 text-slate-400
                    hover:text-blue-600
                  "
                                    aria-label={
                                        showConfirmPassword
                                            ? "Hide confirm password"
                                            : "Show confirm password"
                                    }
                                >
                                    {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                                </button>
                            </div>
                        </div>

                    </div>

                    <p className="mt-4 text-xs text-slate-400">
                        Password must contain at least 8 characters.
                    </p>
                </div>

                {/* ACTIONS */}

                <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 p-5 sm:p-7 bg-slate-50">

                    <Link
                        to="/superadmin/admins"
                        className="
              inline-flex items-center justify-center
              px-6 py-3 rounded-xl
              border border-slate-200 bg-white
              text-slate-600 text-sm font-bold
              hover:bg-slate-100 transition
            "
                    >
                        Cancel
                    </Link>

                    <button
                        type="submit"
                        disabled={loading}
                        className="
              inline-flex items-center justify-center gap-2
              px-7 py-3 rounded-xl
              bg-gradient-to-r from-blue-600 to-cyan-500
              text-white text-sm font-bold
              shadow-lg shadow-blue-500/20
              hover:opacity-90 transition
              disabled:opacity-60 disabled:cursor-not-allowed
            "
                    >
                        <FaUserPlus />
                        {loading ? "Creating Admin..." : "Create Admin Account"}
                    </button>

                </div>

            </form>
        </div>
    );
};

export default CreateAdmin;
