import HeroSection from "./components/HeroSection";
import CategoriesSection from "./components/CategoriesSection";
import ProductsSection, {
  bestSellingProducts,
  featuredProducts,
  premiumProducts,
  guestProducts,
} from "./components/ProductsSection";
import {
  MissionSection,
  WhyChooseSection,
  CTABannerSection,
} from "./components/BannerSections";

export default function Home() {
  return (
    <>
      {/* 1. Hero / Banner */}
      <HeroSection />

      {/* 2. Healthcare Categories */}
      <CategoriesSection />

      {/* 3. Mission / Values Banner */}
      <MissionSection />

      {/* 4. Best Selling Products */}
      <ProductsSection
        title="🔥 Best Selling Products"
        subtitle="Our most loved and top-rated products by customers across Pune"
        products={bestSellingProducts}
        bgClass="white-bg"
        cols={5}
        sectionId="best-selling"
      />

      {/* 5. Featured Products */}
      <ProductsSection
        title="⭐ Featured Products"
        subtitle="Handpicked premium healthcare essentials for your home"
        products={featuredProducts}
        bgClass=""
        cols={4}
        sectionId="featured-products"
      />

      {/* 6. Why Choose NL Healthcare */}
      <WhyChooseSection />

      {/* 7. Guest / Trending Products */}
      <ProductsSection
        title="🌟 Trending Now"
        subtitle="Most searched & ordered products this week in Pune"
        products={guestProducts}
        bgClass="purple-tint"
        cols={5}
        sectionId="trending-products"
      />

      {/* 8. Premium Solutions */}
      <ProductsSection
        title="💎 Premium Solutions"
        subtitle="Advanced medical technology for serious healthcare needs"
        products={premiumProducts}
        bgClass="white-bg"
        cols={4}
        sectionId="premium-solutions"
      />

      {/* 9. CTA / Caring Banner */}
      <CTABannerSection />
    </>  );
}
