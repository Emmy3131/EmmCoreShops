import ProductCollectionPage from "./../Products/ProductCollectionsPage";

const NewArrivalPage = () => {
  return (
    <ProductCollectionPage
      title="New Arrivals"
      eyebrow="Fresh in store"
      subtitle="Explore the latest products added to EmmCoreShops."
      endpoint="/products/new-arrivals"
      emptyMessage="No new arrivals available right now."
    />
  );
};

export default NewArrivalPage;