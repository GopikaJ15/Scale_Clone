// src/pages/ScaleDataEnginePage.tsx
import React from "react";
import Header from "../../HomePage/Header";
import ScaleFooter from "../../HomePage/ScaleFooter";
import HeroSection from "./HeroSection";
import ProductOverview from "./ProductOverview";
import ProcessFlowDiagram from "./ProcessFlowDiagram";
import TestimonialSection from "./TestimonialSection";
import GenerativeAIFeatureSection from "./GenerativeAIFeatureSection";
import BuildAISectionHeader from "./BuildAISectionHeader";
import ExpertiseShowcase from "./ExpertiseShowcase";
import KeyFeatures from "./KeyFeatures";
import DemosHero from "./DemosHero";
import ScaleCodingInterface from "./ScaleChatInterface";
import ScaleDemoGallery from "./ScaleDemoGallery";
import ScaleResourcesSection from "./ScaleResourcesSection";
import Future from "./Future"; // Adjust the import path as necessary

const GenerativeAIDEPage: React.FC = () => {
  return (
    <>
      <Header />
      <HeroSection />
      <ProductOverview />
      <ProcessFlowDiagram />
      <TestimonialSection />
      <GenerativeAIFeatureSection />
      <BuildAISectionHeader />
      <ExpertiseShowcase />
      <GenerativeAIFeatureSection />
      <KeyFeatures />
      <DemosHero />
      <ScaleCodingInterface />
      <ScaleDemoGallery />
      <ScaleResourcesSection />
      <Future />
      <ScaleFooter />
    </>
  );
};

export default GenerativeAIDEPage;
