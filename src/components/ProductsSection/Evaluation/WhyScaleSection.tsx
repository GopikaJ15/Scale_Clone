import React from 'react';

const WhyScaleSection: React.FC = () => {
  return (
    <section className="bg-black text-white py-20 px-6">
      <div className="max-w-6xl mx-auto text-center">
        {/* Header Badge */}
        <div className="inline-block bg-gray-800 text-gray-300 px-4 py-2 rounded-full text-sm font-medium mb-12 tracking-wider uppercase">
          WHY SCALE
        </div>

        {/* Main Heading */}
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-12">
          Reliable and Robust<br />
          Performance Management
        </h2>

        {/* Description */}
        <p className="text-lg md:text-xl text-gray-300 leading-relaxed max-w-4xl mx-auto">
          Scale Evaluation is designed to enable frontier model developers to 
          understand, analyze, and iterate on their models by providing detailed 
          breakdowns of LLMs across multiple facets of performance and safety.
        </p>
      </div>
    </section>
  );
};

export default WhyScaleSection;