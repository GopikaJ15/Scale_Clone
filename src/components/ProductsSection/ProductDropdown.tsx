import React from 'react';

interface ProductItem {
  icon: React.ReactNode;
  title: string;
  description: string;
  href: string;
}

interface ProductDropdownProps {
  isVisible: boolean;
  onClose: () => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}

const ProductDropdown: React.FC<ProductDropdownProps> = ({
  isVisible,
  onMouseEnter,
  onMouseLeave,
}) => {
  if (!isVisible) return null;

  const buildAIProducts: ProductItem[] = [
    {
      icon: (
        <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
          <div className="w-4 h-4 bg-white rounded-sm transform rotate-12"></div>
        </div>
      ),
      title: "Scale Data Engine",
      description: "Data for training models",
      href: "/ScaleDataEngine"
    },
    {
      icon: (
        <div className="w-8 h-8 bg-gray-700 rounded-lg flex items-center justify-center">
          <div className="w-5 h-3 border-2 border-white rounded-sm"></div>
        </div>
      ),
      title: "For Generative AI",
      description: "Supervised fine-tuning and RLHF",
      href: "/GenerativeAIDE"
    },
    {
      icon: (
        <div className="w-8 h-8 bg-gray-700 rounded-lg flex items-center justify-center">
          <div className="w-4 h-3 border-2 border-white"></div>
        </div>
      ),
      title: "For Government",
      description: "High-quality data for public sector",
      href: "/Government"
    },
    {
      icon: (
        <div className="w-8 h-8 bg-gray-700 rounded-lg flex items-center justify-center">
          <div className="w-5 h-2 bg-white rounded-full"></div>
        </div>
      ),
      title: "For Automotive",
      description: "Unlock L2 to L5 autonomy",
      href: "/Automation"
    }
  ];

  const applyAIProducts: ProductItem[] = [
    {
      icon: (
        <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-lg flex items-center justify-center">
          <div className="w-4 h-4 border-2 border-white transform rotate-45"></div>
        </div>
      ),
      title: "Scale Donovan",
      description: "Mission-critical Agentic AI",
      href: "/Donovan"
    },
    {
      icon: (
        <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center">
          <div className="flex flex-col space-y-0.5">
            <div className="w-4 h-0.5 bg-white"></div>
            <div className="w-4 h-0.5 bg-white"></div>
            <div className="w-4 h-0.5 bg-white"></div>
          </div>
        </div>
      ),
      title: "Scale GenAI Platform",
      description: "Full-stack Generative AI",
      href: "/GENAIPlatform"
    }
  ];

  const evaluateAIProducts: ProductItem[] = [
    {
      icon: (
        <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
          <div className="w-4 h-4 border-2 border-white rounded-full"></div>
        </div>
      ),
      title: "Scale Evaluation",
      description: "Evaluation of AI models and applications",
      href: "/Evaluation"
    },
    {
      icon: (
        <div className="w-8 h-8 bg-gray-700 rounded-lg flex items-center justify-center">
          <div className="w-4 h-4 border-2 border-white rounded-full flex items-center justify-center">
            <div className="w-1 h-1 bg-white rounded-full"></div>
          </div>
        </div>
      ),
      title: "For Model Developers",
      description: "Model evaluations and red teaming",
      href: "/model-developers"
    },
    {
      icon: (
        <div className="w-8 h-8 bg-gray-700 rounded-lg flex items-center justify-center">
          <div className="w-4 h-3 bg-white rounded-t-lg"></div>
        </div>
      ),
      title: "For Public Sector",
      description: "Evaluation for AI systems",
      href: "/PublicSectorr"
    },
    {
      icon: (
        <div className="w-8 h-8 bg-gray-700 rounded-lg flex items-center justify-center">
          <div className="w-3 h-4 bg-white rounded-sm"></div>
        </div>
      ),
      title: "For Enterprise",
      description: "Evaluation and monitoring for Enterprise AI apps",
      href: "/Enterprise"
    }
  ];

  const ProductSection: React.FC<{
    title: string;
    products: ProductItem[];
    titleColor: string;
  }> = ({ title, products, titleColor }) => (
    <div className="flex-1">
      <h3 className={`text-sm font-medium mb-4 ${titleColor}`}>{title}</h3>
      <div className="space-y-3">
        {products.map((product, index) => (
          <a
            key={index}
            href={product.href}
            className="flex items-start space-x-3 p-2 rounded-lg hover:bg-gray-800 transition-colors cursor-pointer group"
          >
            <div className="flex-shrink-0 mt-0.5">{product.icon}</div>
            <div className="flex-1 min-w-0">
              <h4 className="text-white text-sm font-medium group-hover:text-blue-400 transition-colors">
                {product.title}
              </h4>
              <p className="text-gray-400 text-xs mt-0.5 leading-relaxed">
                {product.description}
              </p>
            </div>
          </a>
        ))}
      </div>
    </div>
  );

  return (
    <div
      className="absolute top-full -left-45  mt-2 w-[1000px] bg-gray-900 border border-gray-700 rounded-lg shadow-2xl z-50"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <div className="p-8">
        <div className="flex space-x-12">
          <ProductSection
            title="Build AI"
            products={buildAIProducts}
            titleColor="text-purple-400"
          />
          <ProductSection
            title="Apply AI"
            products={applyAIProducts}
            titleColor="text-blue-400"
          />
          <ProductSection
            title="Evaluate AI"
            products={evaluateAIProducts}
            titleColor="text-cyan-400"
          />
        </div>
      </div>
    </div>
  );
};

export default ProductDropdown;
