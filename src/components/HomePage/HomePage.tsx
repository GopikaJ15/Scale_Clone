import React from "react";
import HeroContent from "./HeroContent";
import ScaleHeroSection from "./ScaleHeroSection";
import ScaleFeaturesSection from "./ScaleFeaturesSection";
import ScaleAIProvidersSection from "./ScaleAIProvidersSection";
import AgenticSolutions from "./AgenticSolutions";
import FrontierAIResearch from "./FrontierAIResearch";
import CustomerTestimonials from "./CustomerTestimonials";
import TestimonialSection from "./TestimonialSection";
import CaseStudiesSection from "./CaseStudiesSection";
import HeroCTASection from "./HeroCTASection";
import ScaleFooter from "./ScaleFooter";


const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-black">
      <HeroContent />
      <ScaleHeroSection />
      <ScaleFeaturesSection />
      <ScaleAIProvidersSection />
      <AgenticSolutions />
      <FrontierAIResearch />
      <CustomerTestimonials />
      <TestimonialSection />
      <CaseStudiesSection />
      <HeroCTASection />
      <ScaleFooter />
    
      
    </div>
  );
};

export default HomePage;
