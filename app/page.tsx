import Hero from "@/components/Hero";
import Benefits from "@/components/Benefits";
import CategorySection from "@/components/CategorySection";
import BrandStrip from "@/components/BrandStrip";
import FlashSale from "@/components/FlashSale";
import BeautyCollections from "@/components/BeautyCollections";
import Reviews from "@/components/Reviews";
import BlogSection from "@/components/BlogSection";
import Newsletter from "@/components/Newsletter";
import InstagramGallery from "@/components/InstagramGallery";
import Bestsellers from "@/components/Bestsellers";
import NewArrivals from "@/components/NewArrivals";

export default function HomePage() {
  return (
    <>
      <Hero />
      <BrandStrip />
      <Benefits />
      <CategorySection />
      <NewArrivals />
      <Bestsellers />
      
      <FlashSale />
      <BeautyCollections />
      <img src="/images/makeup.png" alt="makeup" className="w-full h-auto" />
      <Reviews />
      <BlogSection />
      <InstagramGallery />
      <Newsletter />
    </>
  );
}
