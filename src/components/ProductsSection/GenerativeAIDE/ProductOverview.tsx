import React from 'react';

interface ProductOverviewProps {
  className?: string;
}

const ProductOverview: React.FC<ProductOverviewProps> = ({ className = '' }) => {
  return (
    <section className={`bg-black text-white py-20 lg:py-32 ${className}`}>
      <div className="container mx-auto px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          {/* Product Overview Label */}
          <div className="mb-8">
            <span className="text-gray-400 text-sm font-medium tracking-[0.2em] uppercase">
              Product Overview
            </span>
          </div>
          
          {/* Main Heading */}
          <h2 className="text-4xl lg:text-6xl font-light mb-8 leading-tight">
            Generative AI Data Engine
          </h2>
          
          {/* Description */}
          <p className="text-xl lg:text-2xl text-gray-300 font-light leading-relaxed max-w-3xl mx-auto">
            Enables rapid creation of tailored, high-quality<br />
            datasets curated by vetted subject matter experts<br />
            to train the world's most advanced models.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ProductOverview;