import React from 'react';

interface DemosHeroProps {
  className?: string;
}

const DemosHero: React.FC<DemosHeroProps> = ({ className = "" }) => {
  return (
    <section className={`bg-black text-white min-h-screen flex flex-col justify-center items-center px-4 ${className}`}>
      {/* Demos Label */}
      <div className="mb-8 md:mb-12">
        <span className="text-gray-400 text-sm md:text-base font-medium tracking-[0.2em] uppercase">
          DEMOS
        </span>
      </div>

      {/* Main Heading */}
      <div className="text-center max-w-6xl">
        <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-light leading-tight text-white">
          Scale Data Engine Demos
        </h1>
      </div>

      {/* Optional: Add some subtle animation on load */}
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out forwards;
        }
      `}</style>
    </section>
  );
};

export default DemosHero;