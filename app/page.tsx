import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { CB7Section } from "@/components/CB7Section";
import { SolutionsSection } from "@/components/SolutionsSection";
import { N7FeaturesSection } from "@/components/N7FeaturesSection";
import { InsightsSection } from "@/components/InsightsSection";
import { CaseStudiesSection } from "@/components/CaseStudiesSection";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <CB7Section />
        <SolutionsSection />
        <N7FeaturesSection />
        <InsightsSection />
        <CaseStudiesSection />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
