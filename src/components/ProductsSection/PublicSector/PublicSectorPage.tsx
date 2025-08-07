// src/pages/ScaleDataEnginePage.tsx
import React from "react";
import Header from "../../HomePage/Header";
import ScaleFooter from "../../HomePage/ScaleFooter";
import PublicSectorEvaluation from "./PublicSectorEvaluation";
import TestDiverseAITechniques from "./TestDiverseAITechniques";
import AITestingSection from "./AITestingSection";
import TestEvaluationMethodology from "./TestEvaluationMethodology";
import ScaleEvaluationHero from "./ScaleEvaluationHero";
import ScaleFeaturesGrid from "./ScaleFeaturesGrid";
import Dyn from "./dyn";


const GenerativeAIDEPage: React.FC = () => {
  return (
    <>
      <Header />
      <PublicSectorEvaluation />
      <TestDiverseAITechniques />
      <AITestingSection />
      <TestEvaluationMethodology />
      <ScaleEvaluationHero />
      <ScaleFeaturesGrid />
      <Dyn />
      
      <ScaleFooter />
    </>
  );
};

export default GenerativeAIDEPage;
