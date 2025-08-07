import { useEffect, useRef } from "react";
import Automotive_4k_Automotive_4k_mp4 from "../../../assets/Automotive/Automotive_4k_Automotive-4k-mp4.mp4";
import Automotive_4k_Automotive_4k_webm from "../../../assets/Automotive/Automotive_4k_Automotive-4k-webm.webm";

const AutomotiveHeroSection = () => {
  const leftEllipseRef = useRef<SVGGElement>(null);

  // Animate the sensor ellipses
  useEffect(() => {
    const animateEllipses = () => {
      if (leftEllipseRef.current) {
        const time = Date.now() * 0.001;

        // Animate left sensor
        leftEllipseRef.current.style.transform = `
          translate(-50%, -50%) 
          rotateX(${10 + Math.sin(time) * 5}deg) 
          rotateY(${Math.cos(time * 0.7) * 8}deg)
          rotateZ(${Math.sin(time * 0.5) * 3}deg)
        `;
      }
    };

    const interval = setInterval(animateEllipses, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative min-h-screen bg-black text-white overflow-hidden">
      {/* 🔹 Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          className="w-full h-full object-cover opacity-70 filter brightness-125 contrast-125 saturate-150"
          autoPlay
          loop
          muted
          playsInline
        >
          <source src={Automotive_4k_Automotive_4k_mp4} type="video/mp4" />
          <source src={Automotive_4k_Automotive_4k_webm} type="video/webm" />
          Your browser does not support the video tag.
        </video>
      </div>

      {/* Main content container */}
      <div className="relative z-10 flex items-center justify-between h-screen px-8 lg:px-16 xl:px-24">
        {/* Left content */}
        <div className="flex-1 max-w-2xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-light leading-tight mb-6">
            <span className="text-white">Automotive Data</span>
            <br />
            <span
              className="relative inline-block font-bold"
              style={{
                background:
                  "linear-gradient(135deg, #8b5cf6, #a855f7, #c084fc)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Engine
            </span>
          </h1>
          <p className="text-xl lg:text-2xl text-gray-300 mb-8 font-light">
            Unlocking Autonomy with best-in-class data.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <button className="bg-white text-black px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-colors duration-300 flex items-center gap-2 justify-center sm:justify-start">
              Book a Demo
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </button>

            <button className="border border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-black transition-all duration-300 flex items-center gap-2 justify-center sm:justify-start">
              Build AI
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Company logos at bottom */}
      <div className="absolute bottom-8 left-8 lg:left-16 xl:left-24 right-8 lg:right-16 xl:right-24 z-10">
        <div className="flex items-center justify-between opacity-70 hover:opacity-90 transition-opacity duration-300">
          {/* GM logo */}
          <div className="text-white font-bold text-2xl border-2 border-white px-3 py-1 hover:bg-white hover:text-black transition-colors duration-300">
            GM
          </div>

          {/* nuro logo */}
          <div className="text-white font-bold text-2xl hover:text-purple-400 transition-colors duration-300">
            nuro
          </div>

          {/* Valeo logo */}
          <div className="text-white font-bold text-2xl italic hover:text-purple-400 transition-colors duration-300">
            Valeo
          </div>

          {/* OSHKOSH logo */}
          <div className="flex items-center gap-2 hover:scale-105 transition-transform duration-300">
            <div className="w-8 h-8 bg-white rounded-sm flex items-center justify-center">
              <div className="w-4 h-4 bg-black rounded-sm"></div>
            </div>
            <span className="text-white font-bold text-xl tracking-wider">
              OSHKOSH
            </span>
          </div>
        </div>
      </div>

      {/* Background gradient overlay */}
      <div
        className={`absolute inset-0 transition-opacity duration-500 ${"bg-gradient-to-r from-black via-gray-900/50 to-black opacity-80"}`}
      ></div>

      {/* Subtle grid pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
            backgroundSize: "50px 50px",
          }}
        ></div>
      </div>
    </div>
  );
};

export default AutomotiveHeroSection;
