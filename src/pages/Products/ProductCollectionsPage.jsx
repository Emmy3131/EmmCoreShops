import { useEffect, useState } from "react";

import api from "../../library/api";
import ProductGrid from "../../component/Products/ProductGrid";

const ProductCollectionPage = ({
  title,
  eyebrow,
  subtitle,
  endpoint,
  emptyMessage,
}) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const res = await api.get(endpoint);

        setProducts(res.data?.data || []);
      } catch (err) {
        console.error("Product collection error:", err);

        setError(
          err.response?.data?.message ||
            "Unable to load products. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [endpoint]);

  return (
    <main className="min-h-screen bg-[var(--color-background)]">
      {/* PAGE HEADER */}
      <section className="px-4 py-10 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-cyan-500">
            {eyebrow}
          </p>

          <h1 className="text-3xl font-bold sm:text-4xl">
            {title}
          </h1>

          <p className="mt-3 max-w-2xl text-gray-500">
            {subtitle}
          </p>

          <div className="mt-4 text-sm text-gray-500">
            {loading
              ? "Loading products..."
              : `${products.length} products available`}
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="px-3 pb-16 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-7xl">
          {error ? (
            <div className="py-10 text-center">
              <p className="text-red-500">{error}</p>
            </div>
          ) : (
            <ProductGrid
              products={products}
              loading={loading}
              emptyMessage={emptyMessage}
            />
          )}
        </div>
      </section>
    </main>
  );
};

export default ProductCollectionPage;