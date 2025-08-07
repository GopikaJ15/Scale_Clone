// src/pages/ScaleDataEnginePage.tsx
import React from "react";
import Header from "../../HomePage/Header";
import ScaleFooter from "../../HomePage/ScaleFooter";
import ScaleDonovanSection from "./ScaleDonovanSection";
import AIAgentsProductOverview from "./AIAgentsProductOverview";
import ScaleProductsSection from "./ScaleProductsSection";
import DonovanProductsGrid from "./DonovanProductsGrid";
import DataIngestSection from "./DataIngestSection";
import WhyScaleSection from "./WhyScaleSection";
import TrustedSecureSection from "./TrustedSecureSection";
import End from "./End";


const GenerativeAIDEPage: React.FC = () => {
  return (
    <>
      <Header />
      <ScaleDonovanSection />
      <AIAgentsProductOverview />
      <ScaleProductsSection />
      <DonovanProductsGrid />
      <DataIngestSection />
      <WhyScaleSection />
      <TrustedSecureSection />
      <End />
      <ScaleFooter />
    </>
  );
};

export default GenerativeAIDEPage;
