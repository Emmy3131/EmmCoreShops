import ProductCollectionPage from "./../Products/ProductCollectionsPage";

const TrendingProductsPage = () => {
  return (
    <ProductCollectionPage
      title="Trending Products"
      eyebrow="Popular right now"
      subtitle="Discover products shoppers are loving right now."
      endpoint="/products/trending"
      emptyMessage="No trending products available right now."
    />
  );
};

export default TrendingProductsPage;