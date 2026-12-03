
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  FaThLarge,
  FaTshirt,
  FaLaptop,
  FaMobileAlt,
  FaTag,
  FaShoppingBag,
  FaGamepad,
  FaHeadphones,
  FaCamera,
  FaCouch,
  FaChevronRight,
} from "react-icons/fa";

import api from "../../library/api";

/* ================= CATEGORY ICON ================= */

const getCategoryIcon = (name = "") => {
  const category = name.toLowerCase();

  if (
    category.includes("fashion") ||
    category.includes("cloth") ||
    category.includes("wear")
  ) {
    return <FaTshirt />;
  }

  if (category.includes("computer") || category.includes("laptop")) {
    return <FaLaptop />;
  }

  if (category.includes("phone") || category.includes("mobile")) {
    return <FaMobileAlt />;
  }

  if (category.includes("game") || category.includes("gaming")) {
    return <FaGamepad />;
  }

  if (
    category.includes("audio") ||
    category.includes("headphone") ||
    category.includes("accessory")
  ) {
    return <FaHeadphones />;
  }

  if (category.includes("camera") || category.includes("photo")) {
    return <FaCamera />;
  }

  if (category.includes("home") || category.includes("furniture")) {
    return <FaCouch />;
  }

  return <FaShoppingBag />;
};

/* ================= CATEGORY COMPONENT ================= */

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await api.get("/categories");

        setCategories(
          Array.isArray(res.data?.data) ? res.data.data : [],
        );
      } catch (error) {
        console.error("Failed to fetch categories:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  const visibleCategories = categories.slice(0, 6);

  return (
    <section className="border-b border-slate-100 bg-white py-4 md:hidden">

      <div className="mb-3 flex items-center justify-between px-4">

        <div>
          <h2 className="text-sm font-extrabold text-slate-900">
            Explore Categories
          </h2>

          <p className="mt-0.5 text-[10px] text-slate-500">
            Find your favourite products
          </p>
        </div>

        <Link
          to="/products"
          className="flex items-center gap-1 text-[11px] font-bold text-blue-600"
        >
          View all <FaChevronRight />
        </Link>

      </div>

      <div className="scrollbar-hide flex gap-3 overflow-x-auto px-4 pb-1">

        {/* BROWSE ALL */}

        <Link
          to="/products"
          className="group flex w-[76px] shrink-0 flex-col items-center gap-2"
        >
          <div className="flex h-[58px] w-[58px] items-center justify-center rounded-2xl bg-blue-600 text-xl text-white shadow-md shadow-blue-600/20 transition group-active:scale-95">
            <FaThLarge />
          </div>

          <span className="text-center text-[10px] font-bold text-slate-700">
            Browse All
          </span>
        </Link>

        {/* DATABASE CATEGORIES */}

        {loading ? (
          [...Array(3)].map((_, index) => (
            <div
              key={index}
              className="flex w-[76px] shrink-0 flex-col items-center gap-2"
            >
              <div className="h-[58px] w-[58px] animate-pulse rounded-2xl bg-slate-100" />
              <div className="h-2 w-12 animate-pulse rounded bg-slate-100" />
            </div>
          ))
        ) : (
          visibleCategories.map((category, index) => (
            <Link
              key={category._id}
              to={`/category/${category._id}`}
              className="group flex w-[76px] shrink-0 flex-col items-center gap-2"
            >
              <div
                className={`flex h-[58px] w-[58px] items-center justify-center rounded-2xl text-xl shadow-sm transition group-active:scale-95 ${
                  index % 2 === 0
                    ? "bg-cyan-50 text-cyan-600"
                    : "bg-blue-50 text-blue-600"
                }`}
              >
                {getCategoryIcon(category.name)}
              </div>

              <span
                className="max-w-full truncate text-center text-[10px] font-semibold text-slate-700"
                title={category.name}
              >
                {category.name}
              </span>
            </Link>
          ))
        )}

        {/* ALL DEALS */}

        <Link
          to="/deals"
          className="group flex w-[76px] shrink-0 flex-col items-center gap-2"
        >
          <div className="flex h-[58px] w-[58px] items-center justify-center rounded-2xl bg-orange-50 text-xl text-orange-500 shadow-sm transition group-active:scale-95">
            <FaTag />
          </div>

          <span className="text-center text-[10px] font-bold text-slate-700">
            All Deals
          </span>
        </Link>

      </div>
    </section>
  );
};

export default Categories;
