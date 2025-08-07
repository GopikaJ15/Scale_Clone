import React from "react";
import { ArrowRight } from "lucide-react";
import dataenginemp4 from "../../../assets/ScaleDataEngine/Data Engine-4k-mp4.mp4";
import dataengineweb from "../../../assets/ScaleDataEngine/Data Engine-4k-webm.webm";
import dataengineimg from "../../../assets/ScaleDataEngine/computervisionimage.webp";
import scaleLogo from "../../../assets/ScaleDataEngine/scale_logo.svg";
import scaleThunder from "../../../assets/ScaleDataEngine/scalethunder.webp";
const DataEngineHero: React.FC = () => {
  return (
    <section className="bg-black text-white relative overflow-hidden">
      {/* Background overlay */}
      <div className="absolute inset-0 bg-black"></div>

      <div className="relative z-10 px-4 sm:px-6">
        <div className="flex items-center py-10 px-30">
          <div className="grid grid-cols-1 lg:grid-cols-[32%_80%] items-center w-full">
            {/* Left Content */}
            <div className="space-y-4">
              {/* Logo and Title */}
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-auto h-auto flex items-center justify-center">
                    <img
                      src={scaleThunder}
                      alt="Scale Thunder"
                      className="w-25 h-auto"
                    />
                  </div>
                  <div>
                    <img
                      src={scaleLogo}
                      alt="Scale Logo"
                      className="h-6 mb-3"
                    />
                    <h1
                      className="text-4xl md:text-4xl lg:text-[50px] font-normal text-white"
                      style={{ fontFamily: "Aeonik, sans-serif" }}
                    >
                      Data Engine
                    </h1>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="max-w-lg px-2">
                <p className="text-xl text-gray-300 font-normal leading-relaxed">
                  Collect, curate, and annotate data.
                </p>
                <p className="text-xl text-gray-300 font-normal leading-relaxed">
                  Train models and evaluate. Repeat.
                </p>
              </div>

              {/* CTA Button */}
              <div className="pt-4">
                <button className="bg-white text-black px-4 py-2 rounded-md hover:bg-gray-100 transition-colors font-medium flex items-center text-sm">
                  Book a Demo
                  <ArrowRight className="ml-2 h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Right Content replaced with video */}
            <div className="flex items-center justify-center w-full h-full">
              <video
                className="rounded-lg shadow-lg w-full h-auto max-h-[80vh] object-cover"
                autoPlay
                loop
                muted
                playsInline
                poster={dataengineimg}
              >
                <source src={dataenginemp4} type="video/mp4" />
                <source src={dataengineweb} type="video/webm" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DataEngineHero;
