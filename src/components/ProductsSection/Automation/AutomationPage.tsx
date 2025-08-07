// src/pages/ScaleDataEnginePage.tsx
import React from "react";
import Header from "../../HomePage/Header";
import ScaleFooter from "../../HomePage/ScaleFooter";
import AutomotiveHeroSection from "./AutomotiveHeroSection";
import AutomotiveDataEngine from "./AutomotiveDataEngine";
import AutonomyTechStack from "./AutonomyTechStack";
import ModelDevelopmentPhases from "./ModelDevelopmentPhases";
import TrustedAutomotiveSection from "./TrustedAutomotiveSection";
import DataEngineResources from "./DataEngineResources";
import AutomotiveFoundationModel from "./AutomotiveFoundationModel";
import Get from "./Get";

const GenerativeAIDEPage: React.FC = () => {
  return (
    <>
      <Header />
      <AutomotiveHeroSection />
      <AutomotiveDataEngine />
      <AutonomyTechStack />
      <ModelDevelopmentPhases />
      <TrustedAutomotiveSection />
      <DataEngineResources />
      <AutomotiveFoundationModel />
      <Get />
      <ScaleFooter />
    </>
  );
};

export default GenerativeAIDEPage;
