import React, { useEffect, useRef } from 'react';
import homeMp4 from "../../assets/HomeAssests/home.mp4";
import homeWebm from "../../assets/HomeAssests/home.webm";

const HeroCTASection: React.FC = () => {
  const leftEllipseRef = useRef<HTMLDivElement>(null);
  const rightEllipseRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const animateEllipses = () => {
      if (leftEllipseRef.current && rightEllipseRef.current) {
        const time = Date.now() * 0.001;
        
        // Animate left ellipse
        leftEllipseRef.current.style.transform = `
          translate(-50%, -50%) 
          rotateX(${20 + Math.sin(time) * 10}deg) 
          rotateY(${Math.cos(time * 0.7) * 15}deg)
          rotateZ(${Math.sin(time * 0.5) * 5}deg)
        `;
        
        // Animate right ellipse
        rightEllipseRef.current.style.transform = `
          translate(-50%, -50%) 
          rotateX(${-15 + Math.cos(time * 0.8) * 12}deg) 
          rotateY(${Math.sin(time * 0.6) * 18}deg)
          rotateZ(${Math.cos(time * 0.4) * 8}deg)
        `;
      }
    };

    const interval = setInterval(animateEllipses, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative bg-black text-white min-h-screen flex items-center justify-center overflow-hidden">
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
      {/* Main Content */}
      <div className="relative z-10 text-center px-4 md:px-8 max-w-6xl mx-auto">
        <h1 className="text-3xl md:text-5xl lg:text-6xl xl:text-7xl font-light leading-tight mb-12">
          <span className="text-white">The future of Your</span>
          <br />
          <span className="text-white">industry </span>
          <span 
            className="relative inline-block"
            style={{
              background: 'linear-gradient(135deg, #8b5cf6, #a855f7, #c084fc)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            starts here
          </span>
        </h1>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button className="bg-white text-black px-8 py-3 rounded-full font-medium hover:bg-gray-100 transition-colors duration-300 flex items-center space-x-2">
            <span>Book a Demo</span>
            <span className="text-lg">→</span>
          </button>
          
          <button className="border border-white text-white px-8 py-3 rounded-full font-medium hover:bg-white hover:text-black transition-all duration-300 flex items-center space-x-2">
            <span>Build AI</span>
            <span className="text-lg">→</span>
          </button>
        </div>
      </div>

      {/* Subtle Grid Background */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '100px 100px'
        }}
      />
    </div>
  );
};

export default HeroCTASection;