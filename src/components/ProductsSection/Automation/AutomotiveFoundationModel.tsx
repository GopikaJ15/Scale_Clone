import React, { useState, useEffect } from 'react';
import { ArrowRight, Play } from 'lucide-react';

const AutomotiveFoundationModel: React.FC = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [animationFrame, setAnimationFrame] = useState(0);

  // Animation for the cars
  useEffect(() => {
    const interval = setInterval(() => {
      setAnimationFrame(prev => (prev + 1) % 60);
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-black text-white py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Main Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            The Automotive Foundation Model
          </h1>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="text-sm font-medium text-gray-400 tracking-widest uppercase">
              LIVE DEMO
            </div>
            
            <h2 className="text-4xl font-bold leading-tight">
              Introducing Scale's Automotive Foundation Model
            </h2>
            
            <p className="text-xl text-gray-300 leading-relaxed">
              State of the art, language-grounded, perception model to accelerate the development of autonomous vehicles.
            </p>
            
            <button 
              className="group flex items-center space-x-3 text-lg font-medium hover:text-gray-300 transition-colors duration-200"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              <span>Test Drive AFM-1</span>
              <ArrowRight className={`w-5 h-5 transition-transform duration-200 ${isHovered ? 'translate-x-1' : ''}`} />
            </button>
          </div>

          {/* Right Visual Demo */}
          <div className="relative">
            <div className="relative bg-gradient-to-br from-green-400 via-blue-500 to-purple-600 rounded-2xl overflow-hidden aspect-[4/3] p-1">
              {/* Inner container */}
              <div className="w-full h-full bg-gradient-to-br from-lime-300 via-teal-400 to-green-500 rounded-xl relative overflow-hidden">
                
                {/* Street Scene Background */}
                <div className="absolute inset-0">
                  {/* Sky gradient */}
                  <div className="absolute top-0 left-0 right-0 h-1/3 bg-gradient-to-b from-green-200 to-green-300"></div>
                  
                  {/* Buildings */}
                  <div className="absolute top-4 right-4 w-20 h-16 bg-amber-100 rounded opacity-80"></div>
                  <div className="absolute top-8 right-28 w-16 h-12 bg-gray-200 rounded opacity-70"></div>
                  
                  {/* Road surface */}
                  <div className="absolute bottom-0 left-0 right-0 h-2/3 bg-gradient-to-t from-green-400 to-green-300">
                    {/* Road markings */}
                    <div className="absolute bottom-16 left-0 right-0 h-0.5 bg-white opacity-60"></div>
                    <div className="absolute bottom-8 left-0 right-0 h-px bg-yellow-300 opacity-80"></div>
                  </div>
                  
                  {/* Traffic elements */}
                  <div className="absolute top-6 left-8 w-2 h-8 bg-gray-600 rounded-sm">
                    <div className="w-1 h-1 bg-green-400 rounded-full mx-auto mt-1"></div>
                    <div className="w-1 h-1 bg-yellow-400 rounded-full mx-auto mt-1"></div>
                    <div className="w-1 h-1 bg-red-400 rounded-full mx-auto mt-1"></div>
                  </div>
                </div>

                {/* Animated Cars */}
                <div className="absolute inset-0">
                  {/* Purple car (left) */}
                  <div 
                    className="absolute bottom-12 w-16 h-8 bg-purple-600 rounded-lg shadow-lg transition-transform duration-100"
                    style={{
                      left: `${20 + Math.sin(animationFrame * 0.1) * 5}px`,
                      transform: `perspective(100px) rotateY(${Math.sin(animationFrame * 0.05) * 2}deg)`
                    }}
                  >
                    <div className="absolute top-1 left-2 right-2 h-4 bg-purple-700 rounded"></div>
                    <div className="absolute bottom-0 left-1 w-2 h-2 bg-gray-800 rounded-full"></div>
                    <div className="absolute bottom-0 right-1 w-2 h-2 bg-gray-800 rounded-full"></div>
                  </div>

                  {/* Orange car (center-left) */}
                  <div 
                    className="absolute bottom-16 w-14 h-7 bg-orange-500 rounded-lg shadow-lg transition-transform duration-100"
                    style={{
                      left: `${60 + Math.sin(animationFrame * 0.08 + 1) * 3}px`,
                      transform: `perspective(100px) rotateY(${Math.sin(animationFrame * 0.06) * 3}deg)`
                    }}
                  >
                    <div className="absolute top-0.5 left-1.5 right-1.5 h-3 bg-orange-600 rounded"></div>
                    <div className="absolute bottom-0 left-1 w-1.5 h-1.5 bg-gray-800 rounded-full"></div>
                    <div className="absolute bottom-0 right-1 w-1.5 h-1.5 bg-gray-800 rounded-full"></div>
                  </div>

                  {/* Blue car (center) */}
                  <div 
                    className="absolute bottom-14 w-15 h-8 bg-blue-600 rounded-lg shadow-lg transition-transform duration-100"
                    style={{
                      left: `${100 + Math.sin(animationFrame * 0.12 + 2) * 4}px`,
                      transform: `perspective(100px) rotateY(${Math.sin(animationFrame * 0.07) * 2}deg)`
                    }}
                  >
                    <div className="absolute top-1 left-2 right-2 h-4 bg-blue-700 rounded"></div>
                    <div className="absolute bottom-0 left-1 w-2 h-2 bg-gray-800 rounded-full"></div>
                    <div className="absolute bottom-0 right-1 w-2 h-2 bg-gray-800 rounded-full"></div>
                  </div>

                  {/* Red car (right) */}
                  <div 
                    className="absolute bottom-18 w-13 h-7 bg-red-500 rounded-lg shadow-lg transition-transform duration-100"
                    style={{
                      right: `${80 + Math.sin(animationFrame * 0.09 + 3) * 6}px`,
                      transform: `perspective(100px) rotateY(${Math.sin(animationFrame * 0.04) * 4}deg)`
                    }}
                  >
                    <div className="absolute top-0.5 left-1.5 right-1.5 h-3 bg-red-600 rounded"></div>
                    <div className="absolute bottom-0 left-1 w-1.5 h-1.5 bg-gray-800 rounded-full"></div>
                    <div className="absolute bottom-0 right-1 w-1.5 h-1.5 bg-gray-800 rounded-full"></div>
                  </div>

                  {/* Teal car (far right) */}
                  <div 
                    className="absolute bottom-10 w-12 h-6 bg-teal-500 rounded-lg shadow-lg transition-transform duration-100"
                    style={{
                      right: `${30 + Math.sin(animationFrame * 0.11 + 4) * 3}px`,
                      transform: `perspective(100px) rotateY(${Math.sin(animationFrame * 0.05) * 3}deg)`
                    }}
                  >
                    <div className="absolute top-0.5 left-1 right-1 h-2.5 bg-teal-600 rounded"></div>
                    <div className="absolute bottom-0 left-0.5 w-1.5 h-1.5 bg-gray-800 rounded-full"></div>
                    <div className="absolute bottom-0 right-0.5 w-1.5 h-1.5 bg-gray-800 rounded-full"></div>
                  </div>
                </div>

                {/* People/Pedestrians */}
                <div className="absolute top-12 left-12 w-1 h-3 bg-blue-800 rounded-full"></div>
                <div className="absolute top-10 left-16 w-1 h-3 bg-red-800 rounded-full"></div>
                <div className="absolute top-14 right-12 w-1 h-3 bg-purple-800 rounded-full"></div>

                {/* Floating elements for depth */}
                <div className="absolute top-8 left-1/4 w-2 h-1 bg-white opacity-30 rounded-full animate-pulse"></div>
                <div className="absolute top-6 right-1/3 w-1 h-1 bg-yellow-200 opacity-40 rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
              </div>
            </div>

            {/* Play button overlay */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-16 h-16 bg-black bg-opacity-50 rounded-full flex items-center justify-center backdrop-blur-sm">
                <Play className="w-8 h-8 text-white ml-1" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AutomotiveFoundationModel;