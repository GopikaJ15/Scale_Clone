// src/pages/ScaleDataEnginePage.tsx
import React from "react";
import DataEngineHero from "./DataEngineHero";
import Header from "../../HomePage/Header";
import ScaleFooter from "../../HomePage/ScaleFooter";
import TrustedBySection from "./TrustedBySection";
import FeaturesSection from "./FeaturesSection";
import CaseStudiesSection from "../../HomePage/CaseStudiesSection";
import PoweringFrontierAI from "./PoweringFrontierAI";
import DataEngineSection from "./DataEngineSection";
import SupportedAnnotationTypes from "./SupportedAnnotationTypes";
import DataEngineResources from "./DataEngineResources";
import TestimonialSection from "./TestimonialSection";
import ClientLogos from "./ClientLogos";
import CTA from "./CTA";

const ScaleDataEnginePage: React.FC = () => {
  return (
    <>
      <Header />
      <DataEngineHero />
      <TrustedBySection />
      <FeaturesSection />
      <CaseStudiesSection />
      <PoweringFrontierAI />
      <DataEngineSection />
      <SupportedAnnotationTypes />
      <DataEngineResources />
      <TestimonialSection />
      <ClientLogos />
      <CTA />
      
      {/* Footer */}
      <ScaleFooter />
     
    </>
  );
};

export default ScaleDataEnginePage;
