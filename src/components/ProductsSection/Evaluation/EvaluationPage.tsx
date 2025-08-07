// src/pages/ScaleDataEnginePage.tsx
import React from "react";
import Header from "../../HomePage/Header";
import ScaleFooter from "../../HomePage/ScaleFooter";
import EvaluationSection from "./EvaluationSection";
import EvaluationChallenges from "./EvaluationChallenges";
import WhyScaleSection from "./WhyScaleSection";
import ScaleFeaturesGrid from "./ScaleFeaturesGrid";
import LLMRisksSection from "./LLMRisksSection";
import ExpertRedTeamers from "./ExpertRedTeamers";
import RedTeamFeaturesGrid from "./RedTeamFeaturesGrid";
import TestimonialSection from "./TestimonialSection";
import LLMCapabilitiesResources from "./LLMCapabilitiesResources";
import Eva from "./Eva";

const ScaleDataEnginePage: React.FC = () => {
  return (
    <>
      <Header />
      <EvaluationSection />
      <EvaluationChallenges />
      <WhyScaleSection />
      <ScaleFeaturesGrid />
      <LLMRisksSection />
      <ExpertRedTeamers />
      <RedTeamFeaturesGrid />
      <TestimonialSection />
      <LLMCapabilitiesResources />
      <Eva />

      {/* Footer */}
      <ScaleFooter />
    </>
  );
};

export default ScaleDataEnginePage;
