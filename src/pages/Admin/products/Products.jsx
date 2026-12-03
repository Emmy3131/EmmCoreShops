
import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { FaPlus } from "react-icons/fa";
import { toast } from "react-toastify";

import api from "../../../library/api";

import ProductStats from "./ProductStats";
import ProductFilters from "./ProductFilters";
import ProductTable from "./ProductTable";
import PageHeader from "../../../component/Admin/PageHeader";

const Products = () => {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [stats, setStats] = useState({});

  const [loading, setLoading] = useState(true);

  const [filters, setFilters] = useState({
    search: "",
    category: "",
    trending: "",
    flashSale: "",
    sort: "",
  });

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // Track whether the current results are search results.
  const [isSearching, setIsSearching] = useState(false);

  /*
  ==========================
  FETCH PRODUCTS
  ==========================
  */

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);

      let query = `?page=${page}&limit=12`;

      if (filters.category) {
        query += `&category=${encodeURIComponent(filters.category)}`;
      }

      if (filters.sort) {
        query += `&sort=${encodeURIComponent(filters.sort)}`;
      }

      const res = await api.get(`/products${query}`);

      setProducts(res.data.data || []);

      const pagination = res.data.pagination;

      setTotalPages(
        Math.max(1, Number(pagination?.pages) || 1)
      );
    } catch (error) {
      console.error("Products error:", error);
      toast.error(
        error.response?.data?.message || "Failed to load products."
      );
    } finally {
      setLoading(false);
    }
  }, [page, filters.category, filters.sort]);

  /*
  ==========================
  FETCH STATS
  ==========================
  */

  const fetchStats = async () => {
    try {
      const res = await api.get("/products/admin/stats");
      setStats(res.data.data || {});
    } catch (error) {
      console.error("Product stats error:", error);
    }
  };

  /*
  ==========================
  LOAD PRODUCTS
  ==========================
  */

  useEffect(() => {
    if (!isSearching) {
      fetchProducts();
    }
  }, [fetchProducts, isSearching]);

  useEffect(() => {
    fetchStats();
  }, []);

  /*
  ==========================
  SEARCH
  ==========================
  */

  const handleSearch = async (value) => {
    setFilters((prev) => ({
      ...prev,
      search: value,
    }));

    setPage(1);

    if (!value.trim()) {
      setIsSearching(false);
      return;
    }

    try {
      setLoading(true);
      setIsSearching(true);

      const res = await api.get(
        `/products/search?keyword=${encodeURIComponent(value.trim())}`
      );

      setProducts(res.data.data || []);
      setTotalPages(1);
    } catch (error) {
      console.error("Search error:", error);
      toast.error(
        error.response?.data?.message || "Product search failed."
      );
    } finally {
      setLoading(false);
    }
  };

  /*
  ==========================
  FILTER CHANGES
  ==========================
  */

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
    setPage(1);
    setIsSearching(false);
  };

  /*
  ==========================
  DELETE
  ==========================
  */

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`/products/${id}`);

      toast.success("Product deleted successfully.");

      if (isSearching) {
        handleSearch(filters.search);
      } else {
        fetchProducts();
      }

      fetchStats();
    } catch (error) {
      console.error("Delete error:", error);
      toast.error(
        error.response?.data?.message || "Failed to delete product."
      );
    }
  };

  /*
  ==========================
  TOGGLE TRENDING
  ==========================
  */

  const toggleTrending = async (id) => {
    try {
      await api.patch(`/products/${id}/toggle-trending`);

      toast.success("Trending status updated.");

      isSearching ? handleSearch(filters.search) : fetchProducts();
    } catch (error) {
      console.error(error);
      toast.error("Could not update trending status.");
    }
  };

  /*
  ==========================
  TOGGLE FLASH SALE
  ==========================
  */

  const toggleFlashSale = async (id) => {
    try {
      await api.patch(`/products/${id}/toggle-flash-sale`);

      toast.success("Flash sale status updated.");

      isSearching ? handleSearch(filters.search) : fetchProducts();
    } catch (error) {
      console.error(error);
      toast.error("Could not update flash sale status.");
    }
  };

  /*
  ==========================
  PAGINATION
  ==========================
  */

  const handlePrevious = () => {
    if (page > 1) {
      setPage((prev) => prev - 1);
    }
  };

  const handleNext = () => {
    if (page < totalPages) {
      setPage((prev) => prev + 1);
    }
  };

  /*
  ==========================
  RENDER
  ==========================
  */

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">

      <PageHeader
        title="Products Management"
        subtitle="Manage inventory, pricing and product visibility."
        buttonText="Add Product"
        buttonIcon={<FaPlus />}
        onButtonClick={() => navigate("/admin/products/add")}
      />

      <ProductStats stats={stats} />

      <ProductFilters
        filters={filters}
        setFilters={handleFiltersChange}
        onSearch={handleSearch}
      />

      <ProductTable
        products={products}
        loading={loading}
        onDelete={handleDelete}
        onEdit={(id) => navigate(`/admin/products/edit/${id}`)}
        onToggleTrending={toggleTrending}
        onToggleFlashSale={toggleFlashSale}
      />

      {/* PAGINATION */}

      {!isSearching && (
        <div className="flex flex-wrap items-center justify-center gap-4 mt-8">

          <button
            type="button"
            disabled={page <= 1 || loading}
            onClick={handlePrevious}
            className="
              px-5 py-2.5
              rounded-lg
              border border-gray-200
              bg-white
              text-gray-700
              font-medium
              shadow-sm
              transition
              hover:bg-blue-50
              hover:border-blue-400
              disabled:opacity-40
              disabled:cursor-not-allowed
              disabled:hover:bg-white
            "
          >
            Previous
          </button>

          <span className="px-5 py-2.5 rounded-lg bg-blue-600 text-white font-semibold">
            Page {page} of {totalPages}
          </span>

          <button
            type="button"
            disabled={page >= totalPages || loading}
            onClick={handleNext}
            className="
              px-5 py-2.5
              rounded-lg
              border border-gray-200
              bg-white
              text-gray-700
              font-medium
              shadow-sm
              transition
              hover:bg-blue-50
              hover:border-blue-400
              disabled:opacity-40
              disabled:cursor-not-allowed
              disabled:hover:bg-white
            "
          >
            Next
          </button>

        </div>
      )}

    </div>
  );
};

export default Products;
