import React from "react";
import OpenAISVG from "../../../assets/ScaleDataEngine/openai_svg.svg?url";
import MetaSVG from "../../../assets/ScaleDataEngine/meta_svg.svg?url";
import GmSVG from "../../../assets/ScaleDataEngine/gm_svg.svg?url";
import AdeptSVG from "../../../assets/ScaleDataEngine/adept_svg.svg?url";
import CohereSVG from "../../../assets/ScaleDataEngine/cohere_svg.svg?url";
import InstacartSVG from "../../../assets/ScaleDataEngine/instacart_svg.svg?url";
import SquareSVG from "../../../assets/ScaleDataEngine/square_svg.svg?url";
import PinterestSVG from "../../../assets/ScaleDataEngine/pinterest_svg.svg?url";

const TrustedBySection: React.FC = () => {
  return (
    <section className="bg-black text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12 mb-20">
          <div className="flex items-center justify-center">
            <img src={OpenAISVG} alt="OpenAI" className="h-10 w-auto" />
          </div>
          <div className="flex items-center justify-center">
            <img src={MetaSVG} alt="Meta" className="h-10 w-auto" />
          </div>
          <div className="flex items-center justify-center">
            <img src={GmSVG} alt="GM" className="h-10 w-auto" />
          </div>
          <div className="flex items-center justify-center">
            <img src={AdeptSVG} alt="Adept" className="h-10 w-auto" />
          </div>
          <div className="flex items-center justify-center">
            <img src={CohereSVG} alt="Cohere" className="h-10 w-auto" />
          </div>
          <div className="flex items-center justify-center">
            <img src={InstacartSVG} alt="Instacart" className="h-10 w-auto" />
          </div>
          <div className="flex items-center justify-center">
            <img src={SquareSVG} alt="Square" className="h-10 w-auto" />
          </div>
          <div className="flex items-center justify-center">
            <img src={PinterestSVG} alt="Pinterest" className="h-10 w-auto" />
          </div>
        </div>

        <div className="text-center space-y-8">
          <div className="inline-block">
            <span className="text-xs font-medium text-gray-400 uppercase tracking-[0.2em] px-4 py-2 border border-gray-700 rounded-full">
              TRUSTED
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-white leading-tight">
            The Best In The Business
          </h2>
          <div className="max-w-4xl mx-auto">
            <p className="text-lg md:text-xl text-gray-300 leading-relaxed font-light">
              The Scale Data Engine is trusted by the world's leading ML teams
              to accelerate the development of their models. The scale of our
              operations, experts and quality is unmatched in the industry.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustedBySection;
