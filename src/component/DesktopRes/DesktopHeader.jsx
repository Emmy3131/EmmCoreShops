
import {
  FaShoppingCart,
  FaSearch,
  FaBars,
  FaChevronDown,
  FaQuestionCircle,
  FaWallet,
  FaStore,
  FaUser,
  FaBox,
  FaHeart,
  FaSignOutAlt,
  FaTimes,
  FaArrowRight,
} from "react-icons/fa";

import { useEffect, useState } from "react";
import { useNavigate, Link, NavLink } from "react-router-dom";

import api from "../../library/api";
import { useAuth } from "../../Context/AuthContext";
import { useCart } from "../../Context/CartCountContext";
import Button from "../UI/Button";

/* =========================================
   CATEGORY NAME FORMATTER
   Capitalizes only the first letter.
========================================= */

const formatCategoryName = (name = "") => {
  const formattedName = String(name).trim().toLowerCase();

  return formattedName.charAt(0).toUpperCase() + formattedName.slice(1);
};

const DesktopHeader = () => {
  const { user, logout } = useAuth();
  const { cartCount } = useCart();

  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [showCategoryMenu, setShowCategoryMenu] = useState(false);
  const [pages, setPages] = useState([]);

  /* =========================================
     FETCH CATEGORIES
     Original API call preserved.
  ========================================= */

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await api.get("/categories");

        setCategories(res.data?.data || []);
      } catch (error) {
        console.error(
          "Category fetch error:",
          error.response?.data || error.message
        );
      }
    };

    fetchCategories();
  }, []);

  /* =========================================
     SEARCH
  ========================================= */

  const handleSearch = (e) => {
    e.preventDefault();

    if (!search.trim()) return;

    navigate(`/search?keyword=${encodeURIComponent(search.trim())}`);
  };

  /* =========================================
     CART
  ========================================= */

  const handleCart = () => {
    navigate("/cart");
  };

  /* =========================================
     FETCH HELP PAGES
     Original API call preserved.
  ========================================= */

  useEffect(() => {
    const fetchHelpPages = async () => {
      try {
        const res = await api.get("/pages/published");

        if (res.data.status === "success") {
          setPages(res.data.data || []);
        }
      } catch (error) {
        console.error("Failed to load Help CMS pages:", error);
      }
    };

    fetchHelpPages();
  }, []);

  const helpPages = pages.filter(
    (page) => page.section === "help"
  );

  const closeCategoryMenu = () => {
    setShowCategoryMenu(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">

      {/* =========================================
          PROMO BAR
      ========================================= */}

      <div className="bg-gradient-to-r from-blue-800 via-blue-700 to-cyan-600 text-white">
        <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-center gap-2 text-center">

          <span className="text-sm">🚀</span>

          <p className="text-[11px] sm:text-xs font-medium tracking-wide">
            <span className="hidden sm:inline">
              Fast Delivery
              <span className="mx-2 opacity-50">|</span>
              Secure Payments
              <span className="mx-2 opacity-50">|</span>
            </span>
            Shop smarter with EmmCoreShops.
          </p>

        </div>
      </div>

      {/* =========================================
          MAIN HEADER
      ========================================= */}

      <div className="bg-white border-b border-slate-100">

        <div className="max-w-7xl mx-auto px-4 lg:px-6">

          <div className="min-h-[82px] flex items-center gap-4 lg:gap-8">

            {/* LOGO */}

            <Link to="/" className="shrink-0 group">

              <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900">
                EmmCore<span className="text-blue-600">Shops</span>
              </h1>

              <p className="text-[10px] sm:text-[11px] text-slate-500 font-semibold tracking-wider">
                SHOP SMART. SHOP SECURE.
              </p>

            </Link>

            {/* DESKTOP SEARCH */}

            <form
              onSubmit={handleSearch}
              className="hidden md:flex flex-1 max-w-2xl"
            >

              <div className="flex items-center w-full bg-slate-50 border border-slate-200 rounded-xl overflow-hidden transition-all duration-200 focus-within:bg-white focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-500/10">

                <FaSearch className="ml-4 text-slate-400 shrink-0" />

                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search products, brands and categories..."
                  className="w-full min-w-0 px-3 py-3.5 bg-transparent outline-none text-sm text-slate-800 placeholder:text-slate-400"
                />

                <button
                  type="submit"
                  className="px-6 py-3.5 bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors"
                >
                  Search
                </button>

              </div>

            </form>

            {/* RIGHT ACTIONS */}

            <div className="ml-auto flex items-center gap-3 sm:gap-5">

              {/* HELP DROPDOWN */}

              <div className="relative group hidden lg:block">

                <button
                  type="button"
                  className="flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors"
                >
                  <FaQuestionCircle className="text-lg" />
                  <span>Help</span>
                  <FaChevronDown className="text-[10px] group-hover:rotate-180 transition-transform duration-200" />
                </button>

                <div className="absolute right-0 top-full pt-4 w-72 opacity-0 invisible translate-y-2 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-200 z-50">

                  <div className="bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden">

                    <div className="bg-gradient-to-r from-blue-700 to-cyan-500 p-5 text-white">

                      <div className="flex items-center gap-3">

                        <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                          <FaQuestionCircle />
                        </div>

                        <div>
                          <h3 className="font-bold text-sm">
                            Help Center
                          </h3>

                          <p className="text-xs text-white/80 mt-1">
                            How can we help you?
                          </p>
                        </div>

                      </div>

                    </div>

                    <div className="py-2 max-h-80 overflow-y-auto">

                      {helpPages.length > 0 ? (
                        helpPages.map((page) => (

                          <Link
                            key={page._id || page.slug}
                            to={`/page/${page.slug}`}
                            onClick={() => {
                              window.scrollTo({
                                top: 0,
                                behavior: "smooth",
                              });
                            }}
                            className="flex items-center justify-between gap-3 px-5 py-3 text-sm text-slate-600 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                          >

                            <span className="font-medium truncate">
                              {page.title}
                            </span>

                            <FaArrowRight className="text-xs shrink-0" />

                          </Link>

                        ))
                      ) : (

                        <div className="px-5 py-6 text-center">
                          <FaQuestionCircle className="mx-auto text-2xl text-slate-300 mb-2" />

                          <p className="text-sm text-slate-500">
                            Help pages are currently unavailable.
                          </p>
                        </div>

                      )}

                    </div>

                    {helpPages.length > 0 && (
                      <div className="border-t border-slate-100 px-5 py-3 bg-slate-50">
                        <p className="text-[11px] text-slate-400 text-center">
                          Need more help? Select an option above.
                        </p>
                      </div>
                    )}

                  </div>

                </div>

              </div>

              {/* ACCOUNT */}

              {user ? (

                <div className="relative group">

                  <button
                    type="button"
                    className="flex items-center gap-2 text-slate-700 hover:text-blue-600 transition-colors"
                  >

                    <div className="w-10 h-10 rounded-full bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center">
                      <FaUser />
                    </div>

                    <div className="hidden xl:block text-left">
                      <p className="text-[10px] text-slate-400">
                        Welcome back
                      </p>

                      <p className="text-sm font-bold">
                        {user.firstName}
                      </p>
                    </div>

                    <FaChevronDown className="hidden xl:block text-[10px]" />

                  </button>

                  {/* ACCOUNT DROPDOWN */}

                  <div className="absolute right-0 top-full pt-4 w-72 opacity-0 invisible translate-y-2 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-200 z-50">

                    <div className="bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden">

                      <div className="bg-gradient-to-r from-blue-700 to-cyan-500 text-white p-5">

                        <p className="text-xs text-blue-100">
                          Welcome back
                        </p>

                        <h3 className="font-bold text-lg">
                          {user.firstName}
                        </h3>

                      </div>

                      <div className="p-2">

                        <Link
                          to="/profile"
                          className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-slate-600 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                        >
                          <FaUser />
                          Profile
                        </Link>

                        <Link
                          to="/user/orders"
                          className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-slate-600 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                        >
                          <FaBox />
                          My Orders
                        </Link>

                        <Link
                          to="/wishlist"
                          className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-slate-600 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                        >
                          <FaHeart />
                          Wishlist
                        </Link>

                        <Link
                          to="/user/refferal"
                          className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-slate-600 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                        >
                          <FaWallet />
                          Referral Bonus
                        </Link>

                        <Link
                          to="/sell"
                          className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-slate-600 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                        >
                          <FaStore />
                          Sell on EmmCoreShops
                        </Link>

                        <button
                          type="button"
                          onClick={logout}
                          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-red-500 hover:bg-red-50 transition-colors"
                        >
                          <FaSignOutAlt />
                          Logout
                        </button>

                      </div>

                    </div>

                  </div>

                </div>

              ) : (

                /* LOGIN AND SIGNUP */

                <div className="hidden sm:flex items-center gap-2">

                  <Link
                    to="/login"
                    className="px-3 py-2 text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors"
                  >
                    Login
                  </Link>

                  <Button
                    variant="gradient"
                    size="sm"
                    onClick={() => navigate("/signup")}
                  >
                    Sign Up
                  </Button>

                </div>

              )}

              {/* CART */}

              <button
                type="button"
                onClick={handleCart}
                className="relative flex items-center gap-3 px-3 sm:px-4 py-2.5 rounded-xl bg-blue-50 border border-blue-100 text-blue-700 hover:bg-blue-100 transition-all"
              >

                <div className="relative">

                  <FaShoppingCart size={21} />

                  {cartCount > 0 && (

                    <span className="absolute -top-3 -right-3 min-w-5 h-5 px-1 rounded-full bg-cyan-500 text-white text-[10px] font-bold flex items-center justify-center border-2 border-white">
                      {cartCount}
                    </span>

                  )}

                </div>

                <div className="hidden xl:block text-left">

                  <p className="text-[10px] text-slate-500">
                    My Cart
                  </p>

                  <p className="font-bold text-sm">
                    {cartCount} {cartCount === 1 ? "Item" : "Items"}
                  </p>

                </div>

              </button>

            </div>

          </div>

          {/* MOBILE SEARCH */}

          <form
            onSubmit={handleSearch}
            className="md:hidden pb-4"
          >

            <div className="flex items-center bg-slate-50 border border-slate-200 rounded-xl overflow-hidden focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-500/10">

              <FaSearch className="ml-4 text-slate-400 shrink-0" />

              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products and brands..."
                className="w-full min-w-0 px-3 py-3 bg-transparent outline-none text-sm"
              />

              <button
                type="submit"
                className="px-4 py-3 bg-blue-600 text-white text-sm font-semibold"
              >
                Search
              </button>

            </div>

          </form>

          {/* MOBILE AUTH */}

          {!user && (

            <div className="sm:hidden flex items-center gap-3 pb-3">

              <Link
                to="/login"
                className="flex-1 text-center border border-slate-200 rounded-lg py-2 text-sm font-semibold text-slate-700"
              >
                Login
              </Link>

              <Link
                to="/signup"
                className="flex-1 text-center bg-blue-600 text-white rounded-lg py-2 text-sm font-semibold"
              >
                Create Account
              </Link>

            </div>

          )}

        </div>

      </div>

      {/* =========================================
          CATEGORY NAVIGATION
      ========================================= */}

      <nav className="bg-slate-950 text-white border-b border-slate-800">

        <div className="max-w-7xl mx-auto px-4 lg:px-6">

          <div className="flex items-center gap-2">

            {/* ALL CATEGORIES */}

            <button
              type="button"
              onClick={() => setShowCategoryMenu(true)}
              className="shrink-0 flex items-center gap-2 px-4 py-3.5 bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-bold transition-colors"
            >
              <FaBars />
              <span>All Categories</span>
            </button>

            {/* CATEGORY LINKS */}

            <ul className="flex items-center gap-1 overflow-x-auto whitespace-nowrap scrollbar-hide">

              {categories.slice(0, 8).map((category) => (

                <li key={category._id}>

                  <NavLink
                    to={`/category/${category._id}`}
                    className={({ isActive }) =>
                      `block px-3 sm:px-4 py-3.5 text-[11px] sm:text-xs font-semibold tracking-wide transition-colors ${isActive
                        ? "text-cyan-300 bg-white/10"
                        : "text-slate-300 hover:text-white hover:bg-white/5"
                      }`
                    }
                  >
                    {formatCategoryName(category.name)}
                  </NavLink>

                </li>

              ))}

            </ul>

          </div>

        </div>

      </nav>

      {/* =========================================
          CATEGORY OVERLAY
      ========================================= */}

      <div
        onClick={closeCategoryMenu}
        className={`fixed inset-0 bg-slate-950/60 z-[60] transition-opacity duration-300 ${showCategoryMenu
            ? "opacity-100 visible"
            : "opacity-0 invisible pointer-events-none"
          }`}
      />

      {/* =========================================
          CATEGORY DRAWER
      ========================================= */}

      <aside
        className={`fixed top-0 left-0 h-screen w-full max-w-sm bg-white z-[70] shadow-2xl overflow-y-auto transition-transform duration-300 ${showCategoryMenu
            ? "translate-x-0"
            : "-translate-x-full"
          }`}
      >

        {/* DRAWER HEADER */}

        <div className="sticky top-0 z-10 bg-gradient-to-r from-blue-700 to-cyan-500 text-white p-5">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-xs text-blue-100 font-medium uppercase tracking-wider">
                Explore EmmCoreShops
              </p>

              <h2 className="text-xl font-bold mt-1">
                Shop by Category
              </h2>
            </div>

            <button
              type="button"
              onClick={closeCategoryMenu}
              aria-label="Close categories"
              className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors"
            >
              <FaTimes />
            </button>

          </div>

          <Link
            to="/products"
            onClick={closeCategoryMenu}
            className="flex items-center gap-4 mt-5 p-4 rounded-xl bg-white/15 hover:bg-white/25 transition-colors"
          >

            <FaStore size={22} />

            <div>
              <h3 className="font-bold text-sm">
                All Products
              </h3>

              <p className="text-xs text-blue-100 mt-1">
                Browse our complete collection
              </p>
            </div>

            <FaArrowRight className="ml-auto text-sm" />

          </Link>

        </div>

        {/* CATEGORIES */}

        <div className="p-4">

          <div className="flex items-center justify-between mb-4">

            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Available Categories
            </h3>

            <span className="text-xs text-slate-400">
              {categories.length} categories
            </span>

          </div>

          <div className="grid grid-cols-1 gap-2">

            {categories.map((category) => (

              <Link
                key={category._id}
                to={`/category/${category._id}`}
                onClick={closeCategoryMenu}
                className="flex items-center justify-between gap-3 p-4 rounded-xl border border-slate-100 text-slate-700 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600 transition-all"
              >

                <span className="text-sm font-semibold">
                  {formatCategoryName(category.name)}
                </span>

                <FaArrowRight className="text-xs text-blue-500" />

              </Link>

            ))}

          </div>

        </div>

      </aside>

    </header>
  );
};

export default DesktopHeader;
