
import api from "../../library/api";
import { useState, useEffect, useCallback } from "react";

import ProductGrid from "../../component/Products/ProductGrid";
import { Link } from "react-router-dom";
import {
  FaArrowLeft,
  FaShoppingBag,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";

const PRODUCTS_PER_PAGE = 12;

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);

  /*
  =====================================
  FETCH PRODUCTS
  =====================================
  */

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);

      const res = await api.get(
        `/products?page=${page}&limit=${PRODUCTS_PER_PAGE}`
      );

      const fetchedProducts = res.data?.data || [];
      const pagination = res.data?.pagination || {};

      setProducts(fetchedProducts);

      setTotalPages(
        Math.max(1, Number(pagination.pages) || 1)
      );

      setTotalProducts(
        Number(pagination.total ?? res.data?.results ?? fetchedProducts.length)
      );

    } catch (error) {
      console.error("Product fetch error:", error);

      setProducts([]);
      setTotalPages(1);
      setTotalProducts(0);

    } finally {
      setLoading(false);
    }
  }, [page]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  /*
  =====================================
  PAGINATION
  =====================================
  */

  const handlePrevious = () => {
    if (page > 1 && !loading) {
      setPage((prev) => prev - 1);
    }
  };

  const handleNext = () => {
    if (page < totalPages && !loading) {
      setPage((prev) => prev + 1);
    }
  };

  /*
  =====================================
  RENDER
  =====================================
  */

  return (
    <main className="min-h-screen bg-[var(--color-background)]">

      {/* =====================================
          PAGE HEADER
      ===================================== */}

      <section
        className="
          relative
          overflow-hidden
          bg-gradient-to-br
          from-[var(--color-primary)]
          via-[var(--color-primary-dark)]
          to-[var(--color-accent-dark)]
          text-white
        "
      >
        {/* Decorative Background */}

        <div
          className="
            absolute
            -right-20
            -top-20
            h-72
            w-72
            rounded-full
            bg-white/10
            blur-3xl
          "
        />

        <div
          className="
            absolute
            -bottom-32
            left-1/3
            h-72
            w-72
            rounded-full
            bg-cyan-300/10
            blur-3xl
          "
        />

        <div
          className="
            relative
            mx-auto
            max-w-7xl
            px-4
            py-10
            md:px-8
            md:py-16
          "
        >

          {/* BACK LINK */}

          <Link
            to="/"
            className="
              mb-6
              inline-flex
              items-center
              gap-2
              text-sm
              text-blue-100
              transition
              hover:text-white
            "
          >
            <FaArrowLeft size={13} />
            Back to Home Page
          </Link>

          {/* LABEL */}

          <p
            className="
              mb-3
              flex
              items-center
              gap-2
              text-xs
              font-semibold
              uppercase
              tracking-[0.2em]
              text-cyan-200
            "
          >
            <FaShoppingBag />
            Explore our collection
          </p>

          {/* PAGE TITLE */}

          <h1
            className="
              max-w-3xl
              text-3xl
              font-extrabold
              tracking-tight
              md:text-5xl
            "
          >
            All Products
          </h1>

          <p className="mt-2 text-sm text-cyan-200 md:text-base">
            Discover products you'll love.
          </p>

          {/* PRODUCT COUNT */}

          <div
            className="
              mt-5
              inline-flex
              items-center
              gap-2
              rounded-full
              border
              border-white/20
              bg-white/10
              px-4
              py-2
              text-sm
              text-blue-50
              backdrop-blur-md
            "
          >
            <FaShoppingBag className="text-cyan-300" />

            {loading
              ? "Loading products..."
              : `${totalProducts} Products Available`}
          </div>

        </div>
      </section>

      {/* =====================================
          PRODUCT GRID
      ===================================== */}

      <section className="mx-auto max-w-7xl px-4 py-8 md:px-8 md:py-12">

        {!loading && products.length > 0 && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">

            <p className="text-sm text-gray-500">
              Showing{" "}
              <span className="font-semibold text-gray-800">
                {(page - 1) * PRODUCTS_PER_PAGE + 1}
                {" - "}
                {Math.min(page * PRODUCTS_PER_PAGE, totalProducts)}
              </span>
              {" "}of{" "}
              <span className="font-semibold text-gray-800">
                {totalProducts}
              </span>
              {" "}products
            </p>

            <span className="text-sm font-medium text-gray-500">
              Page {page} of {totalPages}
            </span>

          </div>
        )}

        <ProductGrid
          products={products}
          loading={loading}
          emptyMessage="We couldn't find any products at the moment."
        />

        {/* =====================================
            PAGINATION
        ===================================== */}

        {!loading && totalPages > 1 && (
          <div className="mt-12 flex flex-col items-center gap-4">

            <div className="flex items-center justify-center gap-3">

              {/* PREVIOUS */}

              <button
                type="button"
                onClick={handlePrevious}
                disabled={page <= 1 || loading}
                className="
                  inline-flex
                  items-center
                  gap-2
                  rounded-xl
                  border
                  border-gray-200
                  bg-white
                  px-4
                  py-3
                  text-sm
                  font-semibold
                  text-gray-700
                  shadow-sm
                  transition
                  hover:border-blue-400
                  hover:bg-blue-50
                  disabled:cursor-not-allowed
                  disabled:opacity-40
                "
              >
                <FaChevronLeft size={12} />
                Previous
              </button>

              {/* CURRENT PAGE */}

              <div
                className="
                  flex
                  h-11
                  min-w-12
                  items-center
                  justify-center
                  rounded-xl
                  bg-blue-600
                  px-4
                  font-bold
                  text-white
                  shadow-md
                "
              >
                {page}
              </div>

              {/* NEXT */}

              <button
                type="button"
                onClick={handleNext}
                disabled={page >= totalPages || loading}
                className="
                  inline-flex
                  items-center
                  gap-2
                  rounded-xl
                  border
                  border-gray-200
                  bg-white
                  px-4
                  py-3
                  text-sm
                  font-semibold
                  text-gray-700
                  shadow-sm
                  transition
                  hover:border-blue-400
                  hover:bg-blue-50
                  disabled:cursor-not-allowed
                  disabled:opacity-40
                "
              >
                Next
                <FaChevronRight size={12} />
              </button>

            </div>

            <p className="text-xs text-gray-400">
              Page {page} of {totalPages}
            </p>

          </div>
        )}

      </section>

    </main>
  );
};

export default Products;
