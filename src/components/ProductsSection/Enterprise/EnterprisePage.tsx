// src/pages/ScaleDataEnginePage.tsx
import React from "react";
import Header from "../../HomePage/Header";
import ScaleFooter from "../../HomePage/ScaleFooter";
import GenAIEnterpriseEvaluation from "./GenAIEnterpriseEvaluation";
import EnterpriseAIAdoption from "./EnterpriseAIAdoption";
import ScaleGPTrustChart from "./ScaleGPTrustChart";
import ScaleGenAIPlatform from "./ScaleGenAIPlatform";
import MeasureYourAI from "./MeasureYourAI";
import SetYourOwnBar from "./SetYourOwnBar";
import VerifyWithHiTL from "./VerifyWithHiTL";
import Iterate from "./Iterate";
import Deploy from "./Deploy";
import Fu from "./Fu";

const GenerativeAIDEPage: React.FC = () => {
  return (
    <>
      <Header />
      <GenAIEnterpriseEvaluation />
      <EnterpriseAIAdoption />
      <ScaleGPTrustChart />
      <ScaleGenAIPlatform />
      <MeasureYourAI />
      <SetYourOwnBar />
      <VerifyWithHiTL />
      <Iterate />
      <Deploy />
      <Fu />

      <ScaleFooter />
    </>
  );
};

export default GenerativeAIDEPage;
