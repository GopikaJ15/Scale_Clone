// src/pages/ScaleDataEnginePage.tsx
import React from "react";
import Header from "../../HomePage/Header";
import ScaleFooter from "../../HomePage/ScaleFooter";
import PublicSectorDataEngine from "./PublicSectorDataEngine";
import ProductOverview from "./ProductOverview";
import WhyScaleSection from "./WhyScaleSection";
import ScaleFeaturesSection from "./ScaleFeaturesSection";
import ScaleTestimonialDemos from "./ScaleTestimonialDemos";
import ScaleNucleusDashboard from "./ScaleNucleusDashboard";
import ScaleWorkShowcase from "./ScaleWorkShowcase";
import ScaleBlogShowcase from "./ScaleBlogShowcase";
import Ani from "./Ani"; // Adjust the import path as necessary
 // Adjust the import path as necessary


const GovernmentPage: React.FC = () => {
  return (
    <>
      <Header />
      <PublicSectorDataEngine />
      <ProductOverview />
      <WhyScaleSection />
      <ScaleFeaturesSection />
      <ScaleTestimonialDemos />
      <ScaleNucleusDashboard />
      <ScaleWorkShowcase />
      <ScaleBlogShowcase />
      <Ani />
      <ScaleFooter />
    </>
  );
};

export default GovernmentPage;
