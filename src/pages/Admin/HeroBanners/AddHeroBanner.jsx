
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import {
  FaArrowLeft,
  FaSave,
  FaImage,
  FaPlus,
  FaExternalLinkAlt,
} from "react-icons/fa";

import api from "../../../library/api";

const AddHeroBanner = () => {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    subtitle: "",
    image: "",
    buttonText: "Shop Now",
    buttonLink: "/",
    learnMoreText: "Learn More",
    learnMoreLink: "",
    active: true,
    order: 0,
  });

  // Clean up temporary image preview URL.
  useEffect(() => {
    return () => {
      if (preview) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  /* ================= INPUT ================= */

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  /* ================= IMAGE CONVERTER ================= */

  const convertToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();

      reader.readAsDataURL(file);

      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
    });
  };

  /* ================= IMAGE ================= */

  const handleImage = async (e) => {
    const file = e.target.files[0];

    if (!file) return;

    try {
      const base64 = await convertToBase64(file);

      setFormData((prev) => ({
        ...prev,
        image: base64,
      }));

      setPreview(URL.createObjectURL(file));
    } catch (error) {
      console.error("Image conversion error:", error);
      alert("Unable to process this image. Please try another image.");
    }
  };

  /* ================= SUBMIT ================= */

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.image) {
      alert("Please select a banner image.");
      return;
    }

    if (
      formData.learnMoreLink.trim() &&
      !formData.learnMoreText.trim()
    ) {
      alert("Please provide text for the Learn More link.");
      return;
    }

    try {
      setLoading(true);

      const payload = {
        ...formData,
        title: formData.title.trim(),
        subtitle: formData.subtitle.trim(),
        buttonText: formData.buttonText.trim(),
        buttonLink: formData.buttonLink.trim(),
        learnMoreText: formData.learnMoreText.trim(),
        learnMoreLink: formData.learnMoreLink.trim(),
        order: Number(formData.order),
      };

      const res = await api.post("/hero-banners", payload);

      if (res.data.status === "success") {
        alert("Hero banner created successfully!");

        navigate("/admin/hero-banners");
      }
    } catch (error) {
      console.error(
        "Create banner error:",
        error.response?.data || error.message
      );

      alert(
        error.response?.data?.message ||
          "Failed to create banner. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">

      {/* HEADER */}

      <div className="bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-500 rounded-3xl p-6 md:p-8 text-white shadow-xl mb-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-5">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold flex gap-3 items-center">
              <FaPlus />
              Add Hero Banner
            </h1>

            <p className="text-white/80 mt-2">
              Create a promotional banner for your homepage.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate(-1)}
            className="bg-white text-blue-700 px-5 py-3 rounded-xl flex gap-2 items-center font-semibold hover:bg-blue-50 transition"
          >
            <FaArrowLeft />
            Back
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">

        {/* FORM */}

        <form
          onSubmit={handleSubmit}
          className="lg:col-span-2 bg-white rounded-3xl shadow-lg p-6 space-y-6"
        >
          {/* BANNER INFORMATION */}

          <div>
            <h2 className="text-lg font-bold text-gray-800 mb-4">
              Banner Information
            </h2>

            <div className="space-y-4">
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Banner title"
                required
                className="w-full border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none"
              />

              <textarea
                name="subtitle"
                value={formData.subtitle}
                onChange={handleChange}
                placeholder="Banner subtitle or description"
                rows="4"
                className="w-full border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none resize-none"
              />
            </div>
          </div>

          {/* BANNER IMAGE */}

          <div>
            <h2 className="text-lg font-bold text-gray-800 mb-3">
              Banner Image
            </h2>

            <input
              type="file"
              accept="image/*"
              onChange={handleImage}
              required
              className="border border-gray-200 rounded-xl p-3 w-full"
            />

            <p className="text-xs text-gray-500 mt-2">
              Select the image that will appear in your homepage slider.
            </p>
          </div>

          {/* PRIMARY BUTTON */}

          <div className="border-t pt-5">
            <h2 className="text-lg font-bold text-gray-800 mb-4">
              Main Action Button
            </h2>

            <div className="grid md:grid-cols-2 gap-4">
              <input
                type="text"
                name="buttonText"
                value={formData.buttonText}
                onChange={handleChange}
                placeholder="Button text"
                className="border border-gray-200 rounded-xl p-3 w-full"
              />

              <input
                type="text"
                name="buttonLink"
                value={formData.buttonLink}
                onChange={handleChange}
                placeholder="Button destination (e.g. /shop)"
                className="border border-gray-200 rounded-xl p-3 w-full"
              />
            </div>

            <p className="text-xs text-gray-500 mt-2">
              This is your main promotional button, such as Shop Now.
            </p>
          </div>

          {/* LEARN MORE LINK */}

          <div className="border-t pt-5">
            <h2 className="text-lg font-bold text-gray-800 mb-2 flex items-center gap-2">
              <FaExternalLinkAlt className="text-blue-600" />
              Learn More Link
            </h2>

            <p className="text-sm text-gray-500 mb-4">
              Add a second link so visitors can read more about this banner or promotion.
            </p>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Link Text
                </label>

                <input
                  type="text"
                  name="learnMoreText"
                  value={formData.learnMoreText}
                  onChange={handleChange}
                  placeholder="e.g. Learn More"
                  className="border border-gray-200 rounded-xl p-3 w-full focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Destination Link
                </label>

                <input
                  type="text"
                  name="learnMoreLink"
                  value={formData.learnMoreLink}
                  onChange={handleChange}
                  placeholder="e.g. /promotion-details"
                  className="border border-gray-200 rounded-xl p-3 w-full focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
            </div>

            <p className="text-xs text-gray-500 mt-2">
              You can enter an internal route such as /about-promotion or a full external URL.
              Leave the destination empty if you do not want a Learn More link.
            </p>
          </div>

          {/* DISPLAY ORDER */}

          <div className="border-t pt-5">
            <label className="block font-semibold text-gray-800 mb-2">
              Display Order
            </label>

            <input
              type="number"
              name="order"
              min="0"
              value={formData.order}
              onChange={handleChange}
              className="border border-gray-200 rounded-xl p-3 w-full focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          {/* ACTIVE STATUS */}

          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              name="active"
              checked={formData.active}
              onChange={handleChange}
              className="w-4 h-4 accent-blue-600"
            />

            <span className="text-sm font-medium text-gray-700">
              Publish banner immediately
            </span>
          </label>

          {/* SUBMIT */}

          <button
            type="submit"
            disabled={loading}
            className="bg-gradient-to-r from-blue-700 to-cyan-500 text-white px-6 py-3 rounded-xl flex items-center justify-center gap-2 font-semibold hover:opacity-90 transition disabled:opacity-60 disabled:cursor-not-allowed"
          >
            <FaSave />
            {loading ? "Saving..." : "Create Banner"}
          </button>
        </form>

        {/* PREVIEW */}

        <div className="bg-white rounded-3xl shadow-lg p-6 h-fit">
          <h2 className="font-bold flex items-center gap-2 mb-4 text-gray-800">
            <FaImage />
            Banner Preview
          </h2>

          {preview ? (
            <img
              src={preview}
              alt="Hero banner preview"
              className="h-48 w-full object-cover rounded-2xl"
            />
          ) : (
            <div className="h-48 bg-gray-100 rounded-2xl flex justify-center items-center text-gray-400">
              Image Preview
            </div>
          )}

          <h3 className="text-xl font-bold mt-4 text-gray-800">
            {formData.title || "Banner Title"}
          </h3>

          <p className="text-gray-500 mt-2 text-sm">
            {formData.subtitle || "Banner description"}
          </p>

          <div className="flex flex-wrap items-center gap-3 mt-5">
            {formData.buttonText && (
              <span className="inline-flex bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-semibold">
                {formData.buttonText}
              </span>
            )}

            {formData.learnMoreLink && (
              <span className="inline-flex items-center gap-2 text-blue-700 font-semibold text-sm">
                {formData.learnMoreText || "Learn More"}
                <FaExternalLinkAlt size={11} />
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddHeroBanner;
