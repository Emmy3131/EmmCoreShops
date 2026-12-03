
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  FaArrowRight,
  FaChevronLeft,
  FaChevronRight,
  FaShoppingBag,
  FaBolt,
  FaHeadphones,
  FaTags,
  FaTruck,
  FaStar,
  FaShieldAlt,
  FaUndo,
  FaExternalLinkAlt,
} from "react-icons/fa";

import api from "../../library/api";

/* ================= PROMOTIONAL CARDS ================= */

const promotions = [
  {
    title: "Amazing Deals",
    subtitle: "Save more on selected products",
    icon: FaBolt,
    link: "/shop?flashSale=true",
    gradient: "from-blue-600 to-blue-800",
    accent: "bg-blue-400",
  },
  {
    title: "Tech Accessories",
    subtitle: "Everything to complement your tech",
    icon: FaHeadphones,
    link: "/shop?category=accessories",
    gradient: "from-cyan-600 to-teal-700",
    accent: "bg-cyan-300",
  },
  {
    title: "Trending Products",
    subtitle: "Discover what everyone loves",
    icon: FaStar,
    link: "/shop?trending=true",
    gradient: "from-violet-600 to-indigo-800",
    accent: "bg-violet-300",
  },
  {
    title: "Shop Everything",
    subtitle: "Explore our complete collection",
    icon: FaTags,
    link: "/shop",
    gradient: "from-slate-700 to-slate-900",
    accent: "bg-slate-300",
  },
];

/* ================= LINK HELPER ================= */

const isExternalLink = (url) => /^https?:\/\//i.test(url || "");

const BannerLink = ({ to, children, className }) => {
  if (!to) return null;

  if (isExternalLink(to)) {
    return (
      <a
        href={to}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {children}
      </a>
    );
  }

  return (
    <Link to={to} className={className}>
      {children}
    </Link>
  );
};

/* ================= HERO COMPONENT ================= */

const Hero = () => {
  const [banners, setBanners] = useState([]);
  const [current, setCurrent] = useState(0);
  const [loading, setLoading] = useState(true);

  /* ================= FETCH BANNERS ================= */

  useEffect(() => {
    const fetchBanners = async () => {
      try {
        const res = await api.get("/hero-banners");
        const data = res.data?.data || [];

        const activeBanners = Array.isArray(data)
          ? data.filter((item) => item.active !== false)
          : [];

        setBanners(activeBanners);
      } catch (error) {
        console.error(
          "Hero banners:",
          error.response?.data || error.message,
        );
      } finally {
        setLoading(false);
      }
    };

    fetchBanners();
  }, []);

  /* ================= AUTOPLAY ================= */

  useEffect(() => {
    if (banners.length <= 1) return;

    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length);
    }, 5500);

    return () => clearInterval(timer);
  }, [banners.length]);

  /* ================= SLIDER CONTROLS ================= */

  const nextSlide = () => {
    if (!banners.length) return;
    setCurrent((prev) => (prev + 1) % banners.length);
  };

  const previousSlide = () => {
    if (!banners.length) return;
    setCurrent((prev) => (prev - 1 + banners.length) % banners.length);
  };

  const banner = banners[current];

  /* ================= BUTTON STYLES ================= */

  const primaryButton =
    "inline-flex items-center justify-center gap-3 rounded-xl bg-cyan-400 px-6 py-3.5 text-sm font-extrabold text-slate-950 shadow-lg shadow-cyan-950/20 transition hover:-translate-y-1 hover:bg-white";

  const secondaryButton =
    "inline-flex items-center justify-center gap-3 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur transition hover:-translate-y-1 hover:bg-white hover:text-slate-950";

  return (
    <section className="bg-slate-50 py-5 sm:py-7 lg:py-9">
      <div className="mx-auto max-w-[1500px] px-3 sm:px-5 lg:px-8">

        {/* SECTION INTRO */}

        <div className="mb flex flex-wrap items-end justify-between gap-3"></div>

        {/* MAIN HERO */}

        <div className="relative isolate overflow-hidden rounded-2xl bg-[#07182D] shadow-xl shadow-blue-950/10 sm:rounded-3xl">

          {/* BACKGROUND DECORATION */}

          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute -right-20 -top-32 h-96 w-96 rounded-full bg-cyan-400/20 blur-[100px]" />
            <div className="absolute -bottom-40 left-1/4 h-96 w-96 rounded-full bg-blue-600/30 blur-[100px]" />

            <div
              className="absolute inset-0 opacity-[0.045]"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,.7) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.7) 1px, transparent 1px)",
                backgroundSize: "40px 40px",
              }}
            />
          </div>

          {/* LOADING */}

          {loading ? (
            <div className="relative z-10 flex min-h-[420px] items-center justify-center">
              <div className="h-11 w-11 animate-spin rounded-full border-4 border-white/20 border-t-cyan-400" />
            </div>
          ) : banner ? (

            /* DYNAMIC BANNER */

            <div
              key={banner._id || current}
              className="relative z-10 grid min-h-[430px] grid-cols-1 items-center md:grid-cols-2 lg:min-h-[460px]"
            >

              {/* TEXT CONTENT */}

              <div className="relative z-10 px-6 pb-5 pt-9 sm:px-10 sm:pb-8 sm:pt-12 lg:px-14 lg:py-14">


                <h1 className="mt-6 max-w-xl text-3xl font-black leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-5xl xl:text-[3.7rem]">
                  {banner.title || "Discover More. Shop Smarter."}
                </h1>

                <p className="mt-5 max-w-lg text-sm leading-7 text-slate-300 sm:text-base">
                  {banner.subtitle ||
                    "Explore quality smartphones, gadgets and accessories at EmmCoreShops."}
                </p>

                {/* BUTTONS */}

                <div className="mt-7 flex flex-wrap gap-3">

                  <BannerLink
                    to={banner.buttonLink || "/shop"}
                    className={primaryButton}
                  >
                    {banner.buttonText || "Shop Now"}
                    <FaArrowRight />
                  </BannerLink>

                  {banner.learnMoreLink && (
                    <BannerLink
                      to={banner.learnMoreLink}
                      className={secondaryButton}
                    >
                      {banner.learnMoreText || "Learn More"}
                      <FaArrowRight />
                    </BannerLink>
                  )}

                </div>

                {/* TRUST MESSAGE */}

                {/* <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-[10px] font-medium text-slate-400 sm:text-xs">
                  <span className="flex items-center gap-2">
                    <FaShieldAlt className="text-cyan-400" />
                    Trusted shopping
                  </span>

                  <span className="flex items-center gap-2">
                    <FaTruck className="text-cyan-400" />
                    Convenient delivery
                  </span>
                </div> */}

              </div>

              {/* IMAGE */}

              <div className="relative flex min-h-[220px] items-center justify-center px-6 pb-16 sm:min-h-[280px] md:min-h-[390px] md:px-5 md:py-10 lg:min-h-[460px]">

                <div className="absolute h-[75%] w-[75%] rounded-full border border-cyan-300/10 bg-cyan-300/5 shadow-[0_0_100px_rgba(34,211,238,0.12)]" />

                <div className="absolute h-[60%] w-[60%] rounded-full bg-blue-500/15 blur-3xl" />

                {banner.image ? (
                  <img
                    src={banner.image}
                    alt={banner.title || "EmmCore promotion"}
                    className="relative z-10 max-h-[230px] w-full object-contain drop-shadow-[0_25px_40px_rgba(0,0,0,0.5)] sm:max-h-[300px] md:max-h-[340px] lg:max-h-[390px]"
                  />
                ) : (
                  <div className="relative z-10 flex h-48 w-48 items-center justify-center rounded-full border border-cyan-300/20 bg-cyan-300/10">
                    <FaShoppingBag className="text-7xl text-cyan-300" />
                  </div>
                )}

                <div className="absolute bottom-5 right-5 hidden rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-md sm:block md:bottom-10 md:right-8">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-cyan-200">
                    Your tech destination
                  </p>
                  <p className="mt-1 text-sm font-black text-white">
                    EmmCoreShops
                  </p>
                </div>
              </div>

            </div>
          ) : (

            /* DEFAULT BANNER */

            <div className="relative z-10 flex min-h-[430px] items-center px-6 py-12 sm:px-12 lg:px-16">
              <div className="max-w-2xl">

                <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/25 bg-cyan-300/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
                  <FaBolt />
                  Welcome to EmmCoreShops
                </span>

                <h1 className="mt-6 text-4xl font-black leading-tight text-white sm:text-5xl lg:text-6xl">
                  Your Tech.
                  <span className="block text-cyan-400">Your Style.</span>
                  Your Store.
                </h1>

                <p className="mt-5 max-w-lg text-sm leading-7 text-slate-300 sm:text-base">
                  Shop smartphones, gadgets and accessories. Discover quality products and exciting deals.
                </p>

                <Link
                  to="/shop"
                  className={`${primaryButton} mt-7`}
                >
                  Explore Shop <FaArrowRight />
                </Link>

              </div>
            </div>
          )}

          {/* SLIDER NAVIGATION */}

          {banners.length > 1 && (
            <>
              <button
                type="button"
                onClick={previousSlide}
                aria-label="Previous banner"
                className="absolute left-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/30 text-white backdrop-blur transition hover:border-cyan-400 hover:bg-cyan-400 hover:text-slate-950 sm:left-5 sm:h-11 sm:w-11"
              >
                <FaChevronLeft />
              </button>

              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next banner"
                className="absolute right-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/30 text-white backdrop-blur transition hover:border-cyan-400 hover:bg-cyan-400 hover:text-slate-950 sm:right-5 sm:h-11 sm:w-11"
              >
                <FaChevronRight />
              </button>

              <div className="absolute bottom-4 left-0 right-0 z-20 flex justify-center gap-2">
                {banners.map((item, index) => (
                  <button
                    key={item._id || index}
                    type="button"
                    onClick={() => setCurrent(index)}
                    aria-label={`Go to banner ${index + 1}`}
                    aria-current={current === index ? "true" : undefined}
                    className={`h-1.5 rounded-full transition-all ${current === index
                        ? "w-9 bg-cyan-400"
                        : "w-2 bg-white/40 hover:bg-white/80"
                      }`}
                  />
                ))}
              </div>
            </>
          )}

        </div>

        {/* PROMOTIONAL CARDS */}

        <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">

          {promotions.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.title}
                to={item.link}
                className={`group relative flex min-h-[125px] items-center gap-3 overflow-hidden rounded-2xl bg-gradient-to-br ${item.gradient} p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:min-h-[145px] sm:gap-4 sm:p-5`}
              >
                <div className={`absolute -right-8 -top-8 h-28 w-28 rounded-full ${item.accent} opacity-10 transition duration-300 group-hover:scale-150`} />

                <div className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15 text-xl text-white backdrop-blur sm:h-14 sm:w-14 sm:text-2xl">
                  <Icon />
                </div>

                <div className="relative z-10 min-w-0">
                  <h3 className="text-sm font-extrabold text-white sm:text-base">
                    {item.title}
                  </h3>

                  <p className="mt-1 text-[10px] leading-5 text-white/75 sm:text-xs">
                    {item.subtitle}
                  </p>

                  <span className="mt-2 inline-flex items-center gap-2 text-[10px] font-bold text-white sm:text-xs">
                    Explore <FaArrowRight className="transition group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            );
          })}

        </div>

        {/* SHOPPING BENEFITS */}

      </div>
    </section>
  );
};

export default Hero;
