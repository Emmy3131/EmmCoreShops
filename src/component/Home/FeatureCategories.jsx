import { useEffect, useState } from "react";

import api from "../../library/api";
import ProductSection from "../Products/ProductSection";

const FeaturedCategories = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeaturedProducts = async () => {
      try {
        const res = await api.get("/products");

        setProducts(res.data?.data || []);
      } catch (error) {
        console.error(
          "Featured products error:",
          error
        );
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedProducts();
  }, []);

  return (
    <ProductSection
      eyebrow="Explore our collection"
      title="Featured Categories"
      subtitle="Discover products selected for you"
      products={products}
      loading={loading}
      viewAllLink="/products"
      emptyMessage="No featured products available right now."
    />
  );
};

export default FeaturedCategories;