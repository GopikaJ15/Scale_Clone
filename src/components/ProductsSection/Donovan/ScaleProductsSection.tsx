import React from 'react';

interface ProductCardProps {
  title: string;
  description: string;
}

const ProductCard: React.FC<ProductCardProps> = ({ title, description }) => {
  return (
    <div className="flex flex-col space-y-4 max-w-sm">
      <h3 className="text-white text-2xl font-semibold leading-tight">
        {title}
      </h3>
      <p className="text-gray-300 text-base leading-relaxed">
        {description}
      </p>
    </div>
  );
};

const ScaleProductsSection: React.FC = () => {
  const products = [
    {
      title: "Agent Factory",
      description: "Use Donovan's integration with SGP to build and customize AI agents with a no-code interface by accessing data sources, creating knowledge bases, leveraging state-of-the-art models, assigning agent instructions, and connecting agents to existing systems and tools."
    },
    {
      title: "Test & Evaluate",
      description: "Compare model responses and performance metrics from leading models to determine which model is best suited for your mission and workflow - backed by rigorous testing frameworks that prioritize reliability, security, and alignment with DoD AI readiness goals."
    },
    {
      title: "Agent Arsenal",
      description: "Discover and operationalize AI agents and applications designed to force-multiply your organization - aligned with DoD AI ethics principles and engineered for accountability, speed, and scale."
    }
  ];

  return (
    <div className="bg-black min-h-screen py-16 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Products Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16 mb-24">
          {products.map((product, index) => (
            <ProductCard
              key={index}
              title={product.title}
              description={product.description}
            />
          ))}
        </div>

        {/* Bottom Section */}
        <div className="text-center max-w-4xl mx-auto">
          {/* Why Scale Label */}
          <div className="mb-8">
            <span className="text-gray-400 text-sm font-medium tracking-widest uppercase">
              WHY SCALE
            </span>
          </div>

          {/* Main Heading */}
          <h2 className="text-white text-5xl lg:text-6xl font-bold mb-8 leading-tight">
            Foundation of AI Agents
          </h2>

          {/* Subtitle */}
          <p className="text-gray-300 text-xl leading-relaxed max-w-2xl mx-auto">
            Discover the core building blocks that power effective mission-ready AI agents.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ScaleProductsSection;