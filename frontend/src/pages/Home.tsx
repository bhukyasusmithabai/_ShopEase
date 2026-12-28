
import HeroSection from "../components/HeroSection";
import CategorySection from "../components/CategorySection";
import FeaturedProducts from "../components/FeaturedProducts";
import PromoBanner from "../components/PromoBanner";
import BenefitsSection from "../components/BenefitsSection";
import "./Home.css";

function Home() {
  return (
    <div className="home-page">
      <HeroSection />
      <CategorySection />
      <FeaturedProducts />
      <PromoBanner />
      <BenefitsSection />
    </div>
  );
}

export default Home;
