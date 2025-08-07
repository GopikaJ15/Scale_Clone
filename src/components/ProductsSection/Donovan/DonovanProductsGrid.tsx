import React from 'react';
import { 
  Grid3X3, 
  MessageSquare, 
  Users, 
  Settings, 
  Building, 
  ClipboardList, 
  RotateCcw, 
  BarChart3, 
  Shield 
} from 'lucide-react';

interface ProductCardProps {
  icon: React.ReactNode;
  title: string;
  className?: string;
}

const ProductCard: React.FC<ProductCardProps> = ({ icon, title, className = "" }) => {
  return (
    <div className={`bg-gray-800 rounded-2xl p-8 flex flex-col items-center justify-center text-center hover:bg-gray-700 transition-colors duration-300 cursor-pointer ${className}`}>
      <div className="bg-gray-700 rounded-xl p-4 mb-6">
        {icon}
      </div>
      <h3 className="text-white text-xl font-medium">
        {title}
      </h3>
    </div>
  );
};

const DonovanProductsGrid: React.FC = () => {
  const topRowProducts = [
    {
      icon: <Grid3X3 className="w-6 h-6 text-gray-300" />,
      title: "Donovan Applications"
    },
    {
      icon: <MessageSquare className="w-6 h-6 text-gray-300" />,
      title: "Donovan Assistants"
    },
    {
      icon: <Users className="w-6 h-6 text-gray-300" />,
      title: "Donovan Agents"
    }
  ];

  const bottomProducts = [
    {
      icon: <Settings className="w-6 h-6 text-gray-300" />,
      title: "Models"
    },
    {
      icon: <Building className="w-6 h-6 text-gray-300" />,
      title: "Building Blocks"
    },
    {
      icon: <ClipboardList className="w-6 h-6 text-gray-300" />,
      title: "Evaluations"
    },
    {
      icon: <RotateCcw className="w-6 h-6 text-gray-300" />,
      title: "Data Flywheel"
    },
    {
      icon: <BarChart3 className="w-6 h-6 text-gray-300" />,
      title: "Monitoring & Insights"
    },
    {
      icon: <Shield className="w-6 h-6 text-gray-300" />,
      title: "Guardrails & Redteaming"
    }
  ];

  return (
    <div className="bg-black min-h-screen py-16 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Top Row - 3 Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {topRowProducts.map((product, index) => (
            <ProductCard
              key={index}
              icon={product.icon}
              title={product.title}
              className="h-48"
            />
          ))}
        </div>

        {/* Connecting Line */}
        <div className="flex justify-center mb-8">
          <div className="w-96 h-px bg-gray-600 relative">
            <div className="absolute left-1/2 top-0 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-gray-600 rounded-full"></div>
          </div>
        </div>

        {/* Bottom Grid - 6 Cards in rounded rectangle container */}
        <div className="bg-gray-900 rounded-3xl p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {bottomProducts.map((product, index) => (
              <ProductCard
                key={index}
                icon={product.icon}
                title={product.title}
                className="h-40 bg-gray-800"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DonovanProductsGrid;