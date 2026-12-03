
import {
  FaBars,
  FaShoppingCart,
  FaStore,
  FaSearch,
  FaTimes,
  FaArrowRight,
} from "react-icons/fa";

import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useCart } from "../../Context/CartCountContext";

const MobileHeader = ({ openSidebar, setOpenSidebar }) => {
  const navigate = useNavigate();
  const { cartCount } = useCart();

  const [search, setSearch] = useState("");

  // CART
  const handleCart = () => {
    navigate("/cart");
  };

  // SEARCH
  const handleSearch = (e) => {
    e.preventDefault();

    if (!search.trim()) return;

    navigate(
      `/search?keyword=${encodeURIComponent(search.trim())}`
    );
  };

  // LOGO
  const handleHome = () => {
    navigate("/");
  };

  const iconButtonClass = `
    relative
    flex
    h-10
    w-10
    shrink-0
    items-center
    justify-center
    rounded-xl
    transition-all
    duration-200
    active:scale-95
  `;

  return (
    <header className="fixed top-0 left-0 z-50 w-full bg-white/95 shadow-[0_2px_15px_rgba(15,23,42,0.07)] backdrop-blur-xl">

      {openSidebar ? (
        /* SIDEBAR OPEN HEADER */
        <div className="flex h-[68px] items-center justify-between border-b border-slate-100 px-4">

          <button
            type="button"
            onClick={() => setOpenSidebar(false)}
            aria-label="Close menu"
            className={`${iconButtonClass} bg-slate-100 text-slate-700 hover:bg-blue-50 hover:text-blue-600`}
          >
            <FaTimes size={19} />
          </button>

          <button
            type="button"
            onClick={handleHome}
            aria-label="Go to homepage"
            className="flex items-center gap-1 text-xl font-black tracking-tight text-slate-900"
          >
            EmmCore
            <span className="text-blue-600">Shops</span>
            <span className="ml-0.5 h-2 w-2 rounded-full bg-cyan-400" />
          </button>

          <button
            type="button"
            onClick={handleCart}
            aria-label={`Open cart, ${cartCount} items`}
            className={`${iconButtonClass} bg-blue-50 text-blue-600 hover:bg-blue-100`}
          >
            <FaShoppingCart size={19} />

            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-[19px] min-w-[19px] items-center justify-center rounded-full border-2 border-white bg-cyan-500 px-1 text-[10px] font-bold text-white">
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            )}
          </button>
        </div>
      ) : (
        <>
          {/* PROMO STRIP */}
          <div className="relative overflow-hidden bg-gradient-to-r from-blue-800 via-blue-600 to-cyan-500 px-3 py-2 text-center">
            <p className="flex items-center justify-center gap-2 text-[10px] font-semibold tracking-wide text-white sm:text-[11px]">
              <span className="text-sm">✦</span>
              Secure shopping. Quality products. Great value.
              <FaArrowRight className="text-[9px]" />
            </p>
          </div>

          {/* MAIN HEADER */}
          <div className="flex h-[66px] items-center justify-between gap-2 border-b border-slate-100 px-3 sm:px-4">

            {/* MENU */}
            <button
              type="button"
              onClick={() => setOpenSidebar(true)}
              aria-label="Open menu"
              className={`${iconButtonClass} text-slate-700 hover:bg-blue-50 hover:text-blue-600`}
            >
              <FaBars size={20} />
            </button>

            {/* LOGO */}
            <button
              type="button"
              onClick={handleHome}
              aria-label="EmmCoreShops homepage"
              className="flex min-w-0 items-center gap-0.5 text-[19px] font-black tracking-tight text-slate-900 sm:text-xl"
            >
              <span>EmmCore</span>
              <span className="text-blue-600">Shops</span>
              <span className="ml-0.5 h-2 w-2 shrink-0 rounded-full bg-cyan-400" />
            </button>

            {/* ACTIONS */}
            <div className="flex shrink-0 items-center gap-1.5">

              {/* HOME */}
              {/* <button
                type="button"
                onClick={handleHome}
                aria-label="Go to store homepage"
                className={`${iconButtonClass} text-slate-600 hover:bg-blue-50 hover:text-blue-600`}
              >
                <FaStore size={18} />
              </button> */}

              {/* CART */}
              <button
                type="button"
                onClick={handleCart}
                aria-label={`Open cart, ${cartCount} items`}
                className={`${iconButtonClass} bg-blue-600 text-white shadow-md shadow-blue-600/20 hover:bg-blue-700`}
              >
                <FaShoppingCart size={18} />

                {cartCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-[19px] min-w-[19px] items-center justify-center rounded-full border-2 border-white bg-cyan-400 px-1 text-[10px] font-extrabold text-slate-950">
                    {cartCount > 99 ? "99+" : cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* SEARCH */}
          <div className="bg-white px-3 pb-3 pt-2.5 sm:px-4">
            <form onSubmit={handleSearch}>
              <div className="group flex h-[46px] items-center overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 transition-all duration-200 focus-within:border-blue-400 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-500/10">

                <FaSearch className="ml-4 shrink-0 text-sm text-slate-400 transition-colors group-focus-within:text-blue-600" />

                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search phones, gadgets, accessories..."
                  aria-label="Search products"
                  className="h-full min-w-0 flex-1 bg-transparent px-3 text-[13px] text-slate-800 outline-none placeholder:text-slate-400"
                />

                <button
                  type="submit"
                  aria-label="Search"
                  disabled={!search.trim()}
                  className="mr-1.5 flex h-[34px] w-[38px] shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white transition-all hover:bg-blue-700 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <FaSearch size={13} />
                </button>
              </div>
            </form>
          </div>
        </>
      )}
    </header>
  );
};

export default MobileHeader;
