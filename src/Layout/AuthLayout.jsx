
import { Outlet, Link, useNavigate } from "react-router-dom";

import {
  FaArrowLeft,
  FaShieldAlt,
  FaBolt,
  FaTruck,
  FaHeadset,
  FaCheckCircle,
  FaMobileAlt,
  FaShoppingBag,
  FaTags,
  FaCreditCard,
} from "react-icons/fa";

const AuthLayout = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white lg:grid lg:grid-cols-2">

      {/* =========================================
          LEFT SIDE - E-COMMERCE BRAND EXPERIENCE
      ========================================= */}

      <aside className="relative hidden min-h-screen overflow-hidden bg-[#071426] lg:order-1 lg:flex lg:flex-col lg:justify-between">

        {/* FAVICON BACKGROUND */}

        <div
          className="absolute inset-0 opacity-[0.10]"
          style={{
            backgroundImage: "url('/favicon.ico')",
            backgroundRepeat: "repeat",
            backgroundSize: "100px 100px",
          }}
        />

        {/* DARK GRADIENT */}

        <div className="absolute inset-0 bg-gradient-to-br from-[#071426]/95 via-[#0b2341]/95 to-[#063d68]/90" />

        {/* DECORATIVE GLOWS */}

        <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-blue-500/20 blur-[120px]" />

        <div className="absolute -bottom-40 -left-40 h-[450px] w-[450px] rounded-full bg-cyan-500/20 blur-[120px]" />

        {/* CONTENT */}

        <div className="relative z-10 flex flex-1 flex-col p-12 xl:p-16">

          {/* BRAND */}

          <div>
            <Link to="/" className="inline-flex items-center gap-3">

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-xl text-cyan-300 shadow-lg backdrop-blur-md">
                <FaShoppingBag />
              </div>

              <div>
                <h2 className="text-2xl font-black tracking-tight text-white">
                  EmmCore<span className="text-cyan-400">Shops</span>
                </h2>

                <p className="text-[10px] font-semibold uppercase tracking-[3px] text-blue-200">
                  Your Everyday Store
                </p>
              </div>

            </Link>
          </div>

          {/* MAIN E-COMMERCE CONTENT */}

         <div className="mt-10 mb-8 max-w-xl">

            <h1 className="text-4xl font-black leading-[1.2] tracking-tight text-white xl:text-5xl">
              Shop Smarter.
              <br />

              <span className="bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">
                Live Connected.
              </span>
            </h1>

            <p className="mt-6 max-w-md text-base leading-8 text-blue-100/70">
              Discover smartphones, gadgets and accessories that
              match your lifestyle. Find the technology you love
              and enjoy a convenient shopping experience with
              EmmCoreShops.
            </p>

            {/* SHOPPING FEATURES */}

            <div className="mt-10 space-y-6">

              <div className="flex items-start gap-4">

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-cyan-300">
                  <FaMobileAlt />
                </div>

                <div>
                  <h3 className="font-bold text-white">
                    Smartphones & Gadgets
                  </h3>

                  <p className="mt-1 text-sm leading-6 text-blue-100/60">
                    Explore exciting devices and everyday technology essentials.
                  </p>
                </div>

              </div>

              <div className="flex items-start gap-4">

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-cyan-300">
                  <FaTags />
                </div>

                <div>
                  <h3 className="font-bold text-white">
                    Great Finds & Value
                  </h3>

                  <p className="mt-1 text-sm leading-6 text-blue-100/60">
                    Discover products, attractive offers and accessories for your needs.
                  </p>
                </div>

              </div>

              <div className="flex items-start gap-4">

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-cyan-300">
                  <FaTruck />
                </div>

                <div>
                  <h3 className="font-bold text-white">
                    Convenient Shopping
                  </h3>

                  <p className="mt-1 text-sm leading-6 text-blue-100/60">
                    Shop with ease and keep track of your orders.
                  </p>
                </div>

              </div>

              <div className="flex items-start gap-4">

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-cyan-300">
                  <FaHeadset />
                </div>

                <div>
                  <h3 className="font-bold text-white">
                    Customer Support
                  </h3>

                  <p className="mt-1 text-sm leading-6 text-blue-100/60">
                    We're here to help with your shopping experience.
                  </p>
                </div>

              </div>

            </div>

          </div>

          {/* TRUST FOOTER */}

          <div>

            <div className="mb-6 h-px w-full bg-gradient-to-r from-white/20 via-white/10 to-transparent" />

            <div className="flex flex-wrap items-center justify-between gap-4">

              <div className="flex items-center gap-2 text-sm text-blue-100/70">
                <FaCheckCircle className="text-cyan-400" />
                Secure shopping experience
              </div>

              <div className="flex items-center gap-2 text-xs text-blue-100/50">
                <FaCreditCard />
                Convenient checkout
              </div>

            </div>

          </div>

        </div>

      </aside>


      {/* =========================================
          RIGHT SIDE - LOGIN / SIGNUP
      ========================================= */}

      <section className="relative flex min-h-screen flex-col bg-white lg:order-2">

        {/* HEADER */}

        <header className="flex items-center justify-between px-5 py-5 sm:px-10 lg:px-12">

          {/* BACK BUTTON */}

          <button
            type="button"
            onClick={() => navigate("/")}
            className="group flex items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-blue-600"
          >
            <FaArrowLeft className="transition group-hover:-translate-x-1" />
            <span>Back to Store</span>
          </button>

          {/* MOBILE LOGO */}

          <Link
            to="/"
            className="text-xl font-black tracking-tight text-gray-900 lg:hidden"
          >
            EmmCore<span className="text-blue-600">Shops</span>
          </Link>

          {/* SECURITY BADGE */}

          <div className="flex items-center gap-2 rounded-full border border-green-100 bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-700">
            <FaShieldAlt />
            Secure
          </div>

        </header>

        {/* AUTH CONTENT */}

        <main className="flex flex-1 items-center justify-center px-5 py-8 sm:px-10">

          <div className="w-full max-w-md">

            {/* DESKTOP BRAND */}

          

            {/* LOGIN / SIGNUP / FORGOT PASSWORD */}

            <Outlet />

          </div>

        </main>

        {/* FOOTER */}

        <footer className="px-5 py-5 text-center text-xs text-gray-400 sm:px-10">
          © {new Date().getFullYear()} EmmCore Global Networks. All rights reserved.
        </footer>

      </section>


      {/* =========================================
          MOBILE E-COMMERCE INTRODUCTION
      ========================================= */}

      <div className="relative overflow-hidden bg-[#071426] px-6 py-9 lg:hidden">

        {/* MOBILE FAVICON PATTERN */}

        <div
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage: "url('/favicon.ico')",
            backgroundRepeat: "repeat",
            backgroundSize: "70px 70px",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-br from-[#071426]/95 to-[#063d68]/90" />

        <div className="relative z-10 mx-auto max-w-md text-center">

          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-xl text-cyan-300">
            <FaShoppingBag />
          </div>

          <h2 className="text-xl font-black text-white">
            Shop Smarter.{" "}
            <span className="text-cyan-400">Live Connected.</span>
          </h2>

          <p className="mt-3 text-sm leading-6 text-blue-100/70">
            Discover smartphones, gadgets and accessories.
            Find your next favourite tech product at EmmCoreShops.
          </p>

        </div>

      </div>

    </div>
  );
};

export default AuthLayout;
