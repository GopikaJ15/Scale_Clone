// src/pages/ScaleDataEnginePage.tsx
import React from "react";
import Header from "../../HomePage/Header";
import ScaleFooter from "../../HomePage/ScaleFooter";
import GenAIPlatformSection from "./v";
import AgentBuilderSection from "./AgentBuilderSection";
import TestAndEvaluateSection from "./TestAndEvaluateSection";
import CustomModelBuilderSection from "./CustomModelBuilderSection";
import DeploymentsSection from "./DeploymentsSection";
import EnterpriseReadySection from "./EnterpriseReadySection";
import HowItWorksSection from "./HowItWorksSection";
import ScaleHeroSection from "./ScaleHeroSection";
import ScaleUseCasesSection from "./ScaleUseCasesSection";
import ScaleTestimonialSection from "./ScaleTestimonialSection";
import ResourcesSection from "./ResourcesSection";
import Here from "./Here";


const GenerativeAIDEPage: React.FC = () => {
  return (
    <>
      <Header />
      <GenAIPlatformSection />
      <AgentBuilderSection />
      <TestAndEvaluateSection />
      <CustomModelBuilderSection />
      <DeploymentsSection />
      <EnterpriseReadySection />
      <HowItWorksSection />
      <ScaleHeroSection />
      <ScaleUseCasesSection />
      <ScaleTestimonialSection />
      <ResourcesSection />
      <Here />
      <ScaleFooter />
    </>
  );
};

export default GenerativeAIDEPage;
