import React from 'react';
import { Database, Code, Edit3, Target, CheckCircle, User } from 'lucide-react';

const ScaleFeaturesGrid: React.FC = () => {
  const features = [
    {
      id: 1,
      title: "Proprietary Evaluation Sets",
      description: "High-quality evaluation sets across domains and capabilities ensure accurate model assessments without overfitting.",
      icons: [
        <Database className="w-8 h-8" />,
        <Code className="w-8 h-8" />,
        <Edit3 className="w-8 h-8" />
      ],
      gridClass: "row-span-1"
    },
    {
      id: 2,
      title: "Product Experience",
      description: "User-friendly interface for analyzing and reporting on model performance across domains, capabilities, and versioning.",
      mockupType: "dashboard",
      gridClass: "row-span-2 col-span-1"
    },
    {
      id: 3,
      title: "Targeted Evaluations", 
      description: "Custom evaluation sets focus on specific model concerns, enabling precise improvements via new training data.",
      icons: [<Target className="w-12 h-12" />],
      gridClass: "row-span-1"
    },
    {
      id: 4,
      title: "Rater Quality",
      description: "Expert human raters provide reliable evaluations, backed by transparent metrics and quality assurance mechanisms.",
      mockupType: "rater",
      gridClass: "row-span-1"
    },
    {
      id: 5,
      title: "Reporting Consistency",
      description: "Enables standardized model evaluations for true apples-to-apples comparisons across models.",
      mockupType: "chart",
      gridClass: "row-span-1"
    }
  ];

  const renderMockup = (type: string) => {
    switch (type) {
      case 'dashboard':
        return (
          <div className="w-full h-48 bg-gray-800 rounded-lg p-4 mb-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex space-x-2">
                <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              </div>
              <div className="text-xs text-gray-400">scale</div>
            </div>
            <div className="grid grid-cols-2 gap-2 mb-4">
              <div className="bg-gray-700 h-8 rounded"></div>
              <div className="bg-gray-700 h-8 rounded"></div>
            </div>
            <div className="space-y-2">
              {[1, 2, 3, 4].map((item) => (
                <div key={item} className="bg-gray-700 h-4 rounded w-full"></div>
              ))}
            </div>
          </div>
        );
      case 'rater':
        return (
          <div className="w-full h-32 bg-gray-800 rounded-lg p-4 mb-4 flex items-center justify-center">
            <div className="text-center">
              <div className="w-12 h-12 bg-gray-600 rounded-full mx-auto mb-2 flex items-center justify-center">
                <User className="w-6 h-6 text-gray-300" />
              </div>
              <div className="flex items-center justify-center space-x-1">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span className="text-xs text-gray-300">Certified</span>
              </div>
            </div>
          </div>
        );
      case 'chart':
        return (
          <div className="w-full h-32 bg-gray-800 rounded-lg p-4 mb-4">
            <div className="flex items-end justify-between h-full space-x-2">
              {[60, 80, 45, 90, 70, 85].map((height, index) => (
                <div
                  key={index}
                  className="bg-blue-500 rounded-t"
                  style={{ height: `${height}%`, width: '12px' }}
                ></div>
              ))}
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  const renderIcons = (icons: React.ReactNode[]) => {
    return (
      <div className="flex items-center justify-center space-x-4 mb-6 h-32">
        {icons.map((icon, index) => (
          <div key={index} className="w-16 h-16 bg-gray-700 rounded-full flex items-center justify-center text-gray-300">
            {icon}
          </div>
        ))}
      </div>
    );
  };

  return (
    <section className="bg-black text-white py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-auto">
          {/* Proprietary Evaluation Sets */}
          <div className="bg-gray-900 rounded-2xl p-8 border border-gray-800 hover:border-gray-700 transition-colors duration-300">
            {renderIcons(features[0].icons!)}
            <h3 className="text-2xl font-bold mb-4">{features[0].title}</h3>
            <p className="text-gray-300 leading-relaxed">{features[0].description}</p>
          </div>

          {/* Product Experience - Larger card */}
          <div className="bg-gray-900 rounded-2xl p-8 border border-gray-800 hover:border-gray-700 transition-colors duration-300 md:row-span-2">
            {renderMockup(features[1].mockupType!)}
            <h3 className="text-2xl font-bold mb-4">{features[1].title}</h3>
            <p className="text-gray-300 leading-relaxed">{features[1].description}</p>
          </div>

          {/* Targeted Evaluations */}
          <div className="bg-gray-900 rounded-2xl p-8 border border-gray-800 hover:border-gray-700 transition-colors duration-300">
            <div className="flex items-center justify-center mb-6 h-32">
              <div className="relative">
                {/* Target/crosshair icon mockup */}
                <div className="w-20 h-20 border-4 border-gray-600 rounded-full flex items-center justify-center">
                  <div className="w-8 h-8 border-2 border-gray-600 rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
                  </div>
                  {/* Crosshair lines */}
                  <div className="absolute w-24 h-0.5 bg-gray-600 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
                  <div className="absolute w-0.5 h-24 bg-gray-600 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
                </div>
              </div>
            </div>
            <h3 className="text-2xl font-bold mb-4">{features[2].title}</h3>
            <p className="text-gray-300 leading-relaxed">{features[2].description}</p>
          </div>

          {/* Rater Quality */}
          <div className="bg-gray-900 rounded-2xl p-8 border border-gray-800 hover:border-gray-700 transition-colors duration-300">
            {renderMockup(features[3].mockupType!)}
            <h3 className="text-2xl font-bold mb-4">{features[3].title}</h3>
            <p className="text-gray-300 leading-relaxed">{features[3].description}</p>
          </div>

          {/* Reporting Consistency */}
          <div className="bg-gray-900 rounded-2xl p-8 border border-gray-800 hover:border-gray-700 transition-colors duration-300">
            {renderMockup(features[4].mockupType!)}
            <h3 className="text-2xl font-bold mb-4">{features[4].title}</h3>
            <p className="text-gray-300 leading-relaxed">{features[4].description}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ScaleFeaturesGrid;