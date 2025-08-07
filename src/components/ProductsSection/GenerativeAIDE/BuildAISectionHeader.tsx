import React from 'react';

interface BuildAISectionHeaderProps {
  className?: string;
}

const BuildAISectionHeader: React.FC<BuildAISectionHeaderProps> = ({ className = '' }) => {
  return (
    <section className={`bg-black text-white py-20 lg:py-32 ${className}`}>
      <div className="container mx-auto px-6 lg:px-8">
        <div className="text-center max-w-5xl mx-auto">
          
          {/* Section Label */}
          <div className="mb-8">
            <span className="text-gray-400 text-sm font-medium tracking-[0.3em] uppercase">
              Build AI
            </span>
          </div>
          
          {/* Main Heading */}
          <h2 className="text-4xl lg:text-6xl xl:text-7xl font-light mb-8 leading-tight">
            Improve Your Models<br />
            By Improving Your Data
          </h2>
          
          {/* Description */}
          <p className="text-xl lg:text-2xl text-gray-300 font-light leading-relaxed max-w-4xl mx-auto">
            High-quality training data, curated by subject matter experts, is crucial for developing powerful, accurate, Generative AI models.
          </p>
          
        </div>
      </div>
    </section>
  );
};

export default BuildAISectionHeader;