import HeroSection from "@/components/HeroSection";
import Marquee from "@/components/Marquee";
import BentoGrid from "@/components/BentoGrid";
import ToolsShowcase from "@/components/ToolsShowcase";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-bg">
      <HeroSection />
      <Marquee />
      <BentoGrid />
      <ToolsShowcase />
      <FAQ />
      <Footer />
    </div>
  );
}
