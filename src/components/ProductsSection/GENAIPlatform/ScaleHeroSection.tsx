import React from 'react';

const ScaleHeroSection: React.FC = () => {
  return (
    <div className="bg-black text-white min-h-screen">
      {/* Main Hero Section */}
      <div className="container mx-auto px-6 py-16">
        {/* Three Column Feature Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-32">
          {/* Your Data Column */}
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold text-white">Your Data</h2>
            <p className="text-gray-300 leading-relaxed">
              Optimizing LLMs starts with your data. Connect popular data sources and transform your data with the Scale Data Engine to implement optimized RAG pipelines and models fine-tuned for your domain-specific tasks.
            </p>
          </div>

          {/* Your Cloud Column */}
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold text-white">Your Cloud</h2>
            <p className="text-gray-300 leading-relaxed">
              Securely customize and deploy enterprise-grade Generative AI applications in your own VPC, including AWS, Azure, and GCP.
            </p>
          </div>

          {/* Any Model Column */}
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold text-white">Any Model</h2>
            <p className="text-gray-300 leading-relaxed">
              Customize, test, and deploy all major closed and open-source foundation, embedding, and reranking models from OpenAI, Google, Meta, and more.
            </p>
          </div>
        </div>

        {/* Use Cases Section */}
        <div className="text-center space-y-8">
          {/* Use Cases Label */}
          <div className="text-sm font-medium text-orange-400 tracking-widest uppercase mb-8">
            Use Cases
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight max-w-5xl mx-auto">
            Optimize Agents For Your Most Important Use Cases
          </h1>

          {/* Subheading */}
          <p className="text-xl text-gray-300 leading-relaxed max-w-4xl mx-auto mt-8">
            Optimize agent performance for your domain-specific use cases with our advanced agentic infrastructure, retrieval augmented generation (RAG) pipelines, state-of-the-art test and evaluation platform, and our industry-leading ML expertise.
          </p>
        </div>
      </div>

      {/* Background Pattern/Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-gradient-to-br from-orange-500/10 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-blue-500/10 to-transparent rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};

export default ScaleHeroSection;