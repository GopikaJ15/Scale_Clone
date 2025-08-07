import React, { useRef, useEffect } from 'react';
import GenAI_720p_mp4 from "../../../assets/Generative AI DE/GenAI_720p_GenAI-720p-mp4.mp4";
import GenAI_720p_webm from "../../../assets/Generative AI DE/GenAI_720p_GenAI-720p-webm.webm";

interface HeroSectionProps {
  className?: string;
  video1Src?: string;
  video2Src?: string;
}

const HeroSection: React.FC<HeroSectionProps> = ({ 
  className = ''}) => {
  const video1Ref = useRef<HTMLVideoElement>(null);
  const video2Ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Enhanced video play with debugging
    const playVideos = () => {
      console.log('Attempting to play videos...');
      
      if (video1Ref.current) {
        console.log('Video 1 element found');
        video1Ref.current.play()
          .then(() => console.log('Video 1 playing successfully'))
          .catch((error) => console.error('Video 1 play error:', error));
      } else {
        console.log('Video 1 element not found');
      }
      
      if (video2Ref.current) {
        console.log('Video 2 element found');
        video2Ref.current.play()
          .then(() => console.log('Video 2 playing successfully'))
          .catch((error) => console.error('Video 2 play error:', error));
      } else {
        console.log('Video 2 element not found');
      }
    };

    // Try multiple times with increasing delays
    const timer1 = setTimeout(playVideos, 100);
    const timer2 = setTimeout(playVideos, 500);
    const timer3 = setTimeout(playVideos, 1000);
    
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  return (
    <section className={`bg-black text-white min-h-screen flex flex-col justify-center ${className}`}>
      {/* Main Hero Content */}
      <div className="container mx-auto px-6 lg:px-8 flex items-center justify-between min-h-[70vh]">
        {/* Left Content */}
        <div className="flex-1 max-w-2xl">
          <h1 className="text-5xl lg:text-7xl font-light mb-6 leading-tight">
            Generative AI Data Engine
          </h1>
          <p className="text-xl lg:text-2xl text-gray-300 mb-8 font-light">
            Powering the Next Frontier of AI.
          </p>
          <button className="bg-white text-black px-6 py-3 rounded-full font-medium hover:bg-gray-100 transition-colors duration-200 text-lg">
            Book a Demo →
          </button>
        </div>

        {/* Right 3D Cube Visualization with Videos */}
        <div className="flex-1 flex justify-center items-center">
          <div className="relative w-96 h-96">
            {/* 3D Cube made with CSS transforms */}
            <div className="absolute inset-0 transform-gpu preserve-3d animate-spin-slow">
              {/* Front face with Video 1 */}
              <div className="absolute inset-0 transform rotateY-0 translateZ-48 opacity-90 border border-gray-500 overflow-hidden">
                <video
                className="rounded-lg shadow-lg w-full h-auto max-h-[80vh] object-cover"
                autoPlay
                loop
                muted
                playsInline
                poster={GenAI_720p_mp4} // Fallback poster image
              >
                <source src={GenAI_720p_mp4} type="video/mp4" />
                <source src={GenAI_720p_webm} type="video/webm" />
                Your browser does not support the video tag.
              </video>
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-black/20"></div>
                <div className="absolute inset-0 bg-dots opacity-20"></div>
              </div>

              {/* Right face with Video 2 */}
              <div className="absolute inset-0 transform rotateY-90 translateZ-48 opacity-90 border border-gray-500 overflow-hidden">
                <video
                  ref={video2Ref}
                  className="w-full h-full object-cover"
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                  onLoadedData={() => console.log('Video 2 loaded')}
                  onCanPlay={() => console.log('Video 2 can play')}
                  onPlay={() => console.log('Video 2 started playing')}
                  onError={(e) => console.error('Video 2 error:', e)}
                >
                  <source src={GenAI_720p_webm} type="video/webm" />
                  <source src={GenAI_720p_mp4} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-black/20"></div>
                <div className="absolute inset-0 bg-dots opacity-20"></div>
              </div>

              {/* Back face */}
              <div className="absolute inset-0 bg-gradient-to-br from-gray-500 to-gray-700 transform rotateY-180 translateZ-48 opacity-80 border border-gray-500">
                <div className="w-full h-full bg-dots opacity-30"></div>
              </div>

              {/* Left face */}
              <div className="absolute inset-0 bg-gradient-to-br from-gray-600 to-gray-800 transform rotateY-270 translateZ-48 opacity-80 border border-gray-500">
                <div className="w-full h-full bg-dots opacity-30"></div>
              </div>

              {/* Top face */}
              <div className="absolute inset-0 bg-gradient-to-br from-gray-400 to-gray-600 transform rotateX-90 translateZ-48 opacity-80 border border-gray-500">
                <div className="w-full h-full bg-dots opacity-30"></div>
              </div>

              {/* Bottom face */}
              <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900 transform rotateX-270 translateZ-48 opacity-80 border border-gray-500">
                <div className="w-full h-full bg-dots opacity-30"></div>
              </div>
            </div>
            
            {/* Particle effect overlay */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              {[...Array(50)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-1 h-1 bg-white rounded-full opacity-60 animate-pulse"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    animationDelay: `${Math.random() * 2}s`,
                    animationDuration: `${2 + Math.random() * 3}s`
                  }}
                />
              ))}
            </div>

            {/* Ambient glow effect */}
            <div className="absolute inset-0 bg-gradient-radial from-blue-500/10 via-purple-500/5 to-transparent blur-2xl scale-125 pointer-events-none"></div>
          </div>
        </div>
      </div>

      {/* Bottom Section - Trusted by */}
      <div className="container mx-auto px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <p className="text-gray-400 text-lg mb-2">
            Trusted by the world's most ambitious AI teams.
          </p>
          <button className="text-white hover:text-gray-300 transition-colors duration-200 font-medium">
            Meet our customers →
          </button>
        </div>

        {/* Company Logos */}
        <div className="flex justify-center items-center space-x-16 opacity-60">
          {/* OpenAI */}
          <div className="text-2xl font-light tracking-wide">
            OpenAI
          </div>
          
          {/* Meta */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-bold">∞</span>
            </div>
            <span className="text-2xl font-light">Meta</span>
          </div>
          
          {/* Cohere */}
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 bg-white rounded-full"></div>
            <span className="text-2xl font-light">cohere</span>
          </div>
          
          {/* Adept */}
          <div className="text-2xl font-light">
            Adept
          </div>
          
          {/* NTT */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 border-2 border-white rounded-full flex items-center justify-center">
              <span className="text-white text-xs font-bold">○</span>
            </div>
            <span className="text-2xl font-light">NTT</span>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin-slow {
          from {
            transform: rotateX(15deg) rotateY(0deg);
          }
          to {
            transform: rotateX(15deg) rotateY(360deg);
          }
        }
        
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
        
        .preserve-3d {
          transform-style: preserve-3d;
        }
        
        .rotateY-0 {
          transform: rotateY(0deg);
        }
        
        .rotateY-90 {
          transform: rotateY(90deg);
        }
        
        .rotateY-180 {
          transform: rotateY(180deg);
        }
        
        .rotateY-270 {
          transform: rotateY(270deg);
        }
        
        .rotateX-90 {
          transform: rotateX(90deg);
        }
        
        .rotateX-270 {
          transform: rotateX(270deg);
        }
        
        .translateZ-48 {
          transform: translateZ(12rem);
        }
        
        .bg-dots {
          background-image: radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px);
          background-size: 20px 20px;
        }

        .bg-gradient-radial {
          background: radial-gradient(circle, var(--tw-gradient-stops));
        }
        
        /* Hover effects */
        .cube-container:hover .animate-spin-slow {
          animation-play-state: paused;
        }
        
        /* Smooth video transitions */
        video {
          transition: transform 0.3s ease;
        }
        
        video:hover {
          transform: scale(1.02);
        }
      `}</style>
    </section>
  );
};

export default HeroSection;