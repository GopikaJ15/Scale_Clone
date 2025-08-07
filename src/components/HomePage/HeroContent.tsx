import React from "react";
import { ArrowRight } from "lucide-react";
import homeMp4 from "../../assets/HomeAssests/home.mp4";
import homeWebm from "../../assets/HomeAssests/home.webm";
import Header from "./Header";

const HeroContent: React.FC = () => {
  return (
    <section className="relative w-full min-h-screen bg-black text-white overflow-hidden">
      {/* 🔹 Video Background */}
      <div className="absolute inset-0 hidden lg:block z-0">
        <video
          className="w-full h-full object-cover opacity-70 filter brightness-125 contrast-125 saturate-150"
          autoPlay
          loop
          muted
          playsInline
        >
          <source src={homeMp4} type="video/mp4" />
          <source src={homeWebm} type="video/webm" />
          Your browser does not support the video tag.
        </video>
      </div>

      {/* 🔹 Header */}
      <Header />
      {/* 🔹 Hero Section */}
      <div className="relative z-10 flex items-center justify-center min-h-screen px-4">
        <div className="max-w-7xl mx-auto text-center mt-30">
          <h1 className="text-5xl md:text-6xl lg:text-[90px] font-inter font-light font-300 text-white mb-8 leading-tight">
            <span className="bg-gradient-to-r from-violet-500 via-pink-500 to-yellow-200 bg-clip-text text-transparent">
              Breakthrough
            </span>{" "}
            AI from
            <br />
            Data to Deployment
          </h1>
          <p className="text-xl md:text-2xl font-inter font-400 text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
            Scale delivers proven data, evaluations, and outcomes
            <br />
            to AI labs, governments, and the Fortune 500.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-white text-black px-4 py-3 rounded-md hover:bg-gray-100 transition-colors font-medium flex items-center text-1xl">
              Book a Demo
              <ArrowRight className="ml-2 h-5 w-5" />
            </button>
            <button className="bg-transparent border border-gray-600 text-white px-8 py-3 rounded-md hover:border-gray-400 transition-colors font-medium flex items-center text-lg">
              Build AI
              <ArrowRight className="ml-2 h-5 w-5" />
            </button>
          </div>
          <div className="mt-26 text-gray-400 text-sm">
            <span className="opacity-75">Scale works with </span>
            <span className="text-white relative group cursor-pointer">
              Generative AI Companies
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white transition-all duration-500 group-hover:w-full"></span>
            </span>
            <span className="opacity-75">, </span>
            <span className="text-white relative group cursor-pointer">
              U.S. Government Agencies
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white transition-all duration-500 group-hover:w-full"></span>
            </span>
            <span className="opacity-75"> & </span>
            <span className="text-white relative group cursor-pointer">
              Enterprises
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white transition-all duration-500 group-hover:w-full"></span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroContent;
