import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import FeaturedArtists from "@/components/FeaturedArtists";
import ServicesSection from "@/components/ServicesSection";
import PlatformsSection from "@/components/PlatformsSection";
import TeamSection from "@/components/TeamSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <FeaturedArtists />
      <ServicesSection />
      <PlatformsSection />
      <TeamSection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;
