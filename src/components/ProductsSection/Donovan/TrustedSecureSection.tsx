import React from 'react';
import { Check } from 'lucide-react';

interface SecurityCardProps {
  title: string;
  description: string;
}

const SecurityCard: React.FC<SecurityCardProps> = ({ title, description }) => {
  return (
    <div className="flex flex-col items-center text-center space-y-6">
      {/* Check Icon */}
      <div className="bg-gray-800 rounded-xl p-4">
        <Check className="w-6 h-6 text-green-500" />
      </div>
      
      {/* Title */}
      <h3 className="text-white text-2xl font-semibold max-w-xs">
        {title}
      </h3>
      
      {/* Description */}
      <p className="text-gray-300 text-base leading-relaxed max-w-xs">
        {description}
      </p>
    </div>
  );
};

const TrustedSecureSection: React.FC = () => {
  const securityEnvironments = [
    {
      title: "Unclassified/CUI GovCloud",
      description: "DISA IL4 and FedRAMP High Authorized"
    },
    {
      title: "Classified Networks",
      description: "Field-ready on secure government networks"
    },
    {
      title: "Cloud Agnostic",
      description: "Kubernetes containerized platform"
    }
  ];

  return (
    <div className="bg-black min-h-screen py-16 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-20">
          {/* Supported Environments Label */}
          <div className="mb-8">
            <span className="text-gray-400 text-sm font-medium tracking-widest uppercase">
              SUPPORTED ENVIRONMENTS
            </span>
          </div>

          {/* Main Heading */}
          <h2 className="text-white text-5xl lg:text-6xl font-bold mb-8 leading-tight">
            Trusted & Secure
          </h2>

          {/* Subtitle */}
          <p className="text-gray-300 text-xl leading-relaxed max-w-3xl mx-auto">
            Donovan is available on classified and air gapped networks.
          </p>
        </div>

        {/* Security Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          {securityEnvironments.map((environment, index) => (
            <SecurityCard
              key={index}
              title={environment.title}
              description={environment.description}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default TrustedSecureSection;