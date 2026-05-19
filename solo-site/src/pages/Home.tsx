import Header from "@/components/Header";
import Hero from "@/components/Hero";
import PainPoints from "@/components/PainPoints";
import ThreeSteps from "@/components/ThreeSteps";
import FeatureGrid from "@/components/FeatureGrid";
import PrivacyBlock from "@/components/PrivacyBlock";
import Pricing from "@/components/Pricing";
import Faq from "@/components/Faq";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="solo-bg solo-noise min-h-screen text-zinc-900">
      <Header />
      <main>
        <Hero />
        <PainPoints />
        <ThreeSteps />
        <FeatureGrid />
        <PrivacyBlock />
        <Pricing />
        <Faq />
        <Experience />
      </main>
      <Footer />
    </div>
  );
}
