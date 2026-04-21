import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import CarCategoryGrid from "@/components/sections/CarCategoryGrid";
import WhyUsSection from "@/components/sections/WhyUsSection";
import DestinationsSection from "@/components/sections/DestinationsSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <CarCategoryGrid />
        <WhyUsSection />
        <DestinationsSection />
      </main>
      <Footer />
    </>
  );
}
