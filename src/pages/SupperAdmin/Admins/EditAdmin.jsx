
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import {
    FaArrowLeft,
    FaSave,
    FaUserShield,
    FaSync,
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
};

const EditAdmin = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [formData, setFormData] = useState(initialForm);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [admin, setAdmin] = useState(null);

    /* =========================================
       FETCH ADMIN DETAILS
    ========================================= */

    const fetchAdmin = async () => {
        try {
            setLoading(true);

            const res = await api.get(`/admin-accounts/${id}`);

            const adminData = res.data?.data?.admin;

            if (!adminData) {
                throw new Error("Admin account information was not returned.");
            }

            setAdmin(adminData);

            setFormData({
                firstName: adminData.firstName || "",
                lastName: adminData.lastName || "",
                email: adminData.email || "",
                phone: adminData.phone || "",
                country: adminData.country || "",
                address: adminData.address || "",
                dateOfBirth: adminData.dateOfBirth
                    ? new Date(adminData.dateOfBirth).toISOString().split("T")[0]
                    : "",
                gender: adminData.gender || "",
            });
        } catch (err) {
            toast.error(
                err.response?.data?.message ||
                err.message ||
                "Failed to load Admin account."
            );

            navigate("/superadmin/admins");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAdmin();
    }, [id]);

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
        ];

        for (const [field, label] of requiredFields) {
            if (!String(formData[field] || "").trim()) {
                toast.error(`${label} is required.`);
                return false;
            }
        }

        if (
            formData.dateOfBirth &&
            new Date(formData.dateOfBirth) >= new Date()
        ) {
            toast.error("Date of birth must be in the past.");
            return false;
        }

        return true;
    };

    /* =========================================
       UPDATE ADMIN
    ========================================= */

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) return;

        try {
            setSaving(true);

            const payload = {
                firstName: formData.firstName.trim(),
                lastName: formData.lastName.trim(),
                email: formData.email.trim().toLowerCase(),
                phone: formData.phone.trim(),
                country: formData.country.trim(),
                address: formData.address.trim(),
                gender: formData.gender || undefined,
            };

            if (formData.dateOfBirth) {
                payload.dateOfBirth = formData.dateOfBirth;
            }

            await api.patch(`/admin-accounts/${id}`, payload);

            toast.success("Admin account updated successfully.");

            navigate("/superadmin/admins");
        } catch (err) {
            toast.error(
                err.response?.data?.message ||
                "Failed to update Admin account."
            );
        } finally {
            setSaving(false);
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

    /* =========================================
       LOADING STATE
    ========================================= */

    if (loading) {
        return (
            <div className="min-h-[400px] flex flex-col items-center justify-center gap-3">
                <FaSync className="text-3xl text-blue-600 animate-spin" />

                <p className="text-sm font-medium text-slate-500">
                    Loading Admin account...
                </p>
            </div>
        );
    }

    if (!admin) return null;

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
                        Edit Admin Account
                    </h1>

                    <p className="mt-1 text-sm text-slate-500">
                        Update the details of {admin.firstName} {admin.lastName}.
                    </p>
                </div>
            </div>

            {/* ACCOUNT INFORMATION */}

            <div className="flex items-start gap-3 p-4 rounded-2xl border border-blue-100 bg-blue-50">
                <FaUserShield className="mt-1 text-blue-600" />

                <div>
                    <h3 className="text-sm font-bold text-blue-900">
                        Regular Admin Account
                    </h3>

                    <p className="mt-1 text-sm text-blue-700">
                        You can update personal information here. Account role and
                        permissions cannot be changed through this form.
                    </p>
                </div>
            </div>

            {/* FORM */}

            <form
                onSubmit={handleSubmit}
                className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden"
            >

                {/* PERSONAL INFORMATION */}

                <div className="p-5 sm:p-7">
                    <h2 className="text-lg font-bold text-slate-900">
                        Personal Information
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                        Update the Admin's personal and contact details.
                    </p>

                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5">

                        <div>
                            <label className={labelClass}>First Name *</label>

                            <input
                                type="text"
                                name="firstName"
                                value={formData.firstName}
                                onChange={handleChange}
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
                                className={inputClass}
                                required
                            />
                        </div>

                        <div>
                            <label className={labelClass}>Date of Birth</label>

                            <input
                                type="date"
                                name="dateOfBirth"
                                value={formData.dateOfBirth}
                                onChange={handleChange}
                                max={new Date().toISOString().split("T")[0]}
                                className={inputClass}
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
                                rows={3}
                                className={`${inputClass} resize-y`}
                                required
                            />
                        </div>

                    </div>
                </div>

                {/* ACTIONS */}

                <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 p-5 sm:p-7 bg-slate-50 border-t border-slate-100">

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
                        disabled={saving}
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
                        <FaSave />
                        {saving ? "Saving Changes..." : "Save Changes"}
                    </button>

                </div>

            </form>
        </div>
    );
};

export default EditAdmin;
