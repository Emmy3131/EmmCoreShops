
import Hero from "../../component/Home/Hero";
import FeaturedCategories from "../../component/Home/FeatureCategories";
import TrendingProducts from "../../component/Home/TrendingProducts";
import Categories from "../../component/Products/Categories";
import NewArrival from "../../component/Home/NewArrival";

const Home = () => {
  return (
    <main className="min-h-screen bg-slate-50">

      {/* MOBILE CATEGORY SHORTCUTS */}
      <Categories />

      {/* MAIN HERO AND PROMOTIONS */}
      <Hero />

      {/* NEW ARRIVALS */}
      <NewArrival />

      {/* TRENDING PRODUCTS */}
      <TrendingProducts />

      {/* FEATURED CATEGORIES */}
      <FeaturedCategories />

    </main>
  );
};

export default Home;
