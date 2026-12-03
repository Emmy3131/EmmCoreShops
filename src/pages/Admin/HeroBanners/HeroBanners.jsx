
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import {
  FaPlus,
  FaSearch,
  FaImages,
  FaCheckCircle,
  FaTimesCircle,
  FaCalendarAlt,
  FaTrash,
  FaEdit,
  FaEye,
  FaExternalLinkAlt,
  FaLink,
  FaSortAmountDown,
} from "react-icons/fa";

import api from "../../../library/api";
import PageHeader from "../../../component/Admin/PageHeader";

const HeroBanners = () => {
  const navigate = useNavigate();

  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");

  /* ================= FETCH BANNERS ================= */

  const fetchBanners = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await api.get("/hero-banners/admin");

      if (res.data.status === "success") {
        setBanners(res.data.data || []);
      }
    } catch (error) {
      console.error(error.response?.data || error.message);
      setError(
        error.response?.data?.message ||
        "Unable to load hero banners. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBanners();
  }, []);

  /* ================= DELETE BANNER ================= */

  const deleteBanner = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this banner?",
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`/hero-banners/${id}`);

      setBanners((prev) => prev.filter((item) => item._id !== id));
    } catch (error) {
      console.error(error);
      window.alert(
        error.response?.data?.message || "Unable to delete banner.",
      );
    }
  };

  /* ================= TOGGLE STATUS ================= */

  const toggleActive = async (banner) => {
    try {
      const res = await api.patch(`/hero-banners/${banner._id}`, {
        active: !banner.active,
      });

      if (res.data.status === "success") {
        setBanners((prev) =>
          prev.map((item) =>
            item._id === banner._id ? res.data.data : item,
          ),
        );
      }
    } catch (error) {
      console.error(error);
      window.alert(
        error.response?.data?.message || "Unable to update banner status.",
      );
    }
  };

  /* ================= EDIT ================= */

  const handleEdit = (id) => {
    navigate(`/admin/hero-banners/edit/${id}`);
  };

  /* ================= STATISTICS ================= */

  const total = banners.length;
  const active = banners.filter((item) => item.active).length;
  const inactive = banners.filter((item) => !item.active).length;

  const today = banners.filter(
    (item) =>
      new Date(item.createdAt).toDateString() === new Date().toDateString(),
  ).length;

  /* ================= FILTER AND SORT ================= */

  const filteredBanners = banners
    .filter((item) => {
      const searchValue = search.toLowerCase();

      const searchMatch =
        item.title?.toLowerCase().includes(searchValue) ||
        item.subtitle?.toLowerCase().includes(searchValue);

      const statusMatch =
        statusFilter === "all"
          ? true
          : statusFilter === "active"
            ? item.active
            : !item.active;

      return searchMatch && statusMatch;
    })
    .sort((a, b) => {
      if (sortBy === "title") {
        return (a.title || "").localeCompare(b.title || "");
      }

      if (sortBy === "order") {
        return (a.order || 0) - (b.order || 0);
      }

      if (sortBy === "oldest") {
        return new Date(a.createdAt) - new Date(b.createdAt);
      }

      return new Date(b.createdAt) - new Date(a.createdAt);
    });

  /* ================= URL DISPLAY ================= */

  const isExternalLink = (url) => /^https?:\/\//i.test(url || "");

  const LinkPreview = ({ label, url }) => (
    <div className="flex items-start gap-2 text-sm min-w-0">
      <FaLink className="text-blue-500 mt-1 shrink-0" />

      <div className="min-w-0">
        <p className="font-semibold text-gray-700">{label}</p>

        {url ? (
          <a
            href={url}
            target={isExternalLink(url) ? "_blank" : undefined}
            rel={isExternalLink(url) ? "noopener noreferrer" : undefined}
            className="text-blue-600 hover:text-cyan-600 break-all"
          >
            {url}
            {isExternalLink(url) && (
              <FaExternalLinkAlt className="inline ml-1 text-xs" />
            )}
          </a>
        ) : (
          <p className="text-gray-400 italic">Not configured</p>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8 space-y-6">

      {/* HEADER */}

      <PageHeader
        title="Hero Banners"
        subtitle="Manage homepage sliders, promotions and banner links"
        buttonText="Create Banner"
        buttonIcon={<FaPlus />}
        onButtonClick={() => navigate("/admin/hero-banners/add")}
      />

      {/* STATISTICS */}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        <StatCard
          icon={<FaImages />}
          title="Total Banners"
          value={total}
        />

        <StatCard
          icon={<FaCheckCircle />}
          title="Active Banners"
          value={active}
        />

        <StatCard
          icon={<FaTimesCircle />}
          title="Hidden Banners"
          value={inactive}
        />

        <StatCard
          icon={<FaCalendarAlt />}
          title="Created Today"
          value={today}
        />
      </div>

      {/* FILTERS */}

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 grid md:grid-cols-3 gap-4">

        <div className="relative">
          <FaSearch className="absolute left-4 top-4 text-gray-400" />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search banner..."
            className="w-full border border-gray-200 rounded-xl p-3 pl-12 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="all">All Status</option>
          <option value="active">Active</option>
          <option value="inactive">Hidden</option>
        </select>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
          <option value="title">Sort by Title</option>
          <option value="order">Display Order</option>
        </select>
      </div>

      {/* BANNERS */}

      {loading ? (
        <div className="bg-white rounded-2xl p-12 text-center">
          <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-500">Loading banners...</p>
        </div>
      ) : error ? (
        <div className="bg-white rounded-2xl p-10 text-center">
          <p className="text-red-600 mb-4">{error}</p>

          <button
            onClick={fetchBanners}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg"
          >
            Try Again
          </button>
        </div>
      ) : filteredBanners.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center">
          <FaImages className="mx-auto text-gray-300 text-5xl mb-4" />

          <h2 className="font-bold text-xl text-gray-800">
            No banners found
          </h2>

          <p className="text-gray-500 mt-2">
            {search || statusFilter !== "all"
              ? "Try changing your search or filters."
              : "Create your first homepage banner to get started."}
          </p>

          {!search && statusFilter === "all" && (
            <button
              onClick={() => navigate("/admin/hero-banners/add")}
              className="mt-5 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl"
            >
              <FaPlus className="inline mr-2" />
              Create Banner
            </button>
          )}
        </div>
      ) : (
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">

          {filteredBanners.map((banner) => (
            <div
              key={banner._id}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition"
            >

              {/* IMAGE */}

              <div className="relative">
                <img
                  src={banner.image}
                  alt={banner.title}
                  className="h-52 w-full object-cover"
                />

                <span
                  className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-bold ${banner.active
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                    }`}
                >
                  {banner.active ? "Active" : "Hidden"}
                </span>

                <span className="absolute bottom-3 left-3 bg-black/60 text-white text-xs px-3 py-1 rounded-full">
                  Display Order: {banner.order ?? 0}
                </span>
              </div>

              {/* CONTENT */}

              <div className="p-5 space-y-4">

                <div>
                  <h2 className="font-bold text-xl text-gray-900">
                    {banner.title}
                  </h2>

                  <p className="text-gray-500 mt-2 text-sm">
                    {banner.subtitle || "No subtitle provided"}
                  </p>
                </div>

                {/* BUTTON LINKS */}

                <div className="bg-gray-50 rounded-xl p-4 space-y-4">

                  <div>
                    <p className="text-xs font-bold text-gray-400 uppercase mb-2">
                      Main Button
                    </p>

                    <LinkPreview
                      label={banner.buttonText || "Shop Now"}
                      url={banner.buttonLink || "/"}
                    />
                  </div>

                  <div className="border-t border-gray-200 pt-3">
                    <p className="text-xs font-bold text-gray-400 uppercase mb-2">
                      Secondary Button
                    </p>

                    {banner.learnMoreLink ? (
                      <LinkPreview
                        label={banner.learnMoreText || "Learn More"}
                        url={banner.learnMoreLink}
                      />
                    ) : (
                      <p className="text-sm text-gray-400 italic">
                        Learn More link not configured
                      </p>
                    )}
                  </div>

                </div>

                {/* ACTIONS */}

                <div className="flex items-center gap-2 pt-2">

                  <button
                    onClick={() => handleEdit(banner._id)}
                    title="Edit banner"
                    className="flex-1 flex justify-center items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-3 py-3 rounded-xl transition"
                  >
                    <FaEdit />
                    <span className="text-sm font-semibold">Edit</span>
                  </button>

                  <button
                    onClick={() => toggleActive(banner)}
                    title={banner.active ? "Hide banner" : "Activate banner"}
                    className="flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-600 text-white px-4 py-3 rounded-xl transition"
                  >
                    <FaEye />
                  </button>

                  <button
                    onClick={() => deleteBanner(banner._id)}
                    title="Delete banner"
                    className="flex items-center justify-center bg-red-600 hover:bg-red-700 text-white px-4 py-3 rounded-xl transition"
                  >
                    <FaTrash />
                  </button>

                </div>

              </div>
            </div>
          ))}

        </div>
      )}
    </div>
  );
};

/* ================= STAT CARD ================= */

const StatCard = ({ icon, title, value }) => (
  <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex items-center gap-4">

    <div className="bg-blue-50 text-blue-600 p-4 rounded-2xl text-xl">
      {icon}
    </div>

    <div>
      <p className="text-gray-500 text-sm">{title}</p>

      <h2 className="text-3xl font-bold text-gray-900">
        {value}
      </h2>
    </div>

  </div>
);

export default HeroBanners;
