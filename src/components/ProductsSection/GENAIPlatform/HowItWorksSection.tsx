import React from 'react';
import { Plus, Cloud } from 'lucide-react';

const HowItWorksSection: React.FC = () => {
  const dataSources = [
    { name: 'AWS S3 Bucket', icon: '🪣', color: 'bg-orange-600' },
    { name: 'Azure Blob Storage', icon: '🔷', color: 'bg-blue-500' },
    { name: 'Google Drive', icon: '🟡', color: 'bg-yellow-500' },
    { name: 'Confluence Wiki', icon: '🔵', color: 'bg-blue-600' },
    { name: 'Microsoft Sharepoint', icon: '💚', color: 'bg-green-600' },
    { name: 'Request New', icon: '+', color: 'bg-gray-600' },
  ];

  const aiModels = [
    { name: 'OpenAI O3', icon: '🌀', color: 'bg-teal-500' },
    { name: 'Google Gemini 2.5 Pro', icon: '🔷', color: 'bg-blue-600' },
    { name: 'X.AI Grok 3', icon: '⚫', color: 'bg-gray-800' },
    { name: 'Meta Llama 3.1', icon: '🔵', color: 'bg-blue-500' },
    { name: 'Mixtral', icon: '🟠', color: 'bg-orange-500' },
    { name: 'Cohere Command', icon: '⚪', color: 'bg-gray-700' },
  ];

  return (
    <div className="bg-black text-white min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-gray-400 text-sm font-medium tracking-widest uppercase mb-8">
            HOW IT WORKS
          </p>
          <h1 className="text-5xl md:text-6xl font-bold mb-8 leading-tight">
            Your Data, Your Cloud, Any Model
          </h1>
          <p className="text-xl text-gray-300 max-w-5xl mx-auto leading-relaxed">
            Accelerate and scale your Generative AI journey with the full-stack platform 
            to build, test, and deploy enterprise-ready Generative AI applications, 
            customized with your own data. Equip your entire organization to build 
            optimized solutions using your data, with any model, on your cloud.
          </p>
        </div>

        {/* Integration Diagram */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          {/* Data Sources */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-gray-300 mb-6 text-center lg:text-left">
              Data Sources
            </h3>
            <div className="grid grid-cols-3 gap-3">
              {dataSources.map((source, index) => (
                <div
                  key={index}
                  className="bg-gray-900 border border-gray-700 rounded-lg p-4 hover:border-gray-600 transition-colors cursor-pointer"
                >
                  <div className="flex flex-col items-center space-y-2">
                    {source.icon === '+' ? (
                      <div className="w-12 h-12 bg-gray-600 rounded-lg flex items-center justify-center">
                        <Plus className="w-6 h-6 text-gray-300" />
                      </div>
                    ) : (
                      <div className={`w-12 h-12 ${source.color} rounded-lg flex items-center justify-center text-2xl`}>
                        {source.icon}
                      </div>
                    )}
                    <span className="text-xs text-gray-300 text-center leading-tight">
                      {source.name}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Center Cloud Diagram */}
          <div className="flex justify-center items-center relative">
            <div className="relative w-80 h-80">
              {/* Central Cloud */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <div className="w-20 h-12 bg-gray-600 rounded-full flex items-center justify-center">
                  <Cloud className="w-8 h-8 text-gray-300" />
                </div>
              </div>

              {/* AWS */}
              <div className="absolute top-8 left-1/2 transform -translate-x-1/2">
                <div className="w-16 h-16 bg-gray-800 border border-gray-600 rounded-full flex items-center justify-center">
                  <span className="text-orange-400 text-xs font-bold">aws</span>
                </div>
              </div>

              {/* Azure (Triangle) */}
              <div className="absolute top-1/2 left-8 transform -translate-y-1/2">
                <div className="w-16 h-16 bg-gray-800 border border-gray-600 rounded-full flex items-center justify-center">
                  <div className="w-0 h-0 border-l-4 border-r-4 border-b-6 border-l-transparent border-r-transparent border-b-blue-500"></div>
                </div>
              </div>

              {/* GCP */}
              <div className="absolute top-1/2 right-8 transform -translate-y-1/2">
                <div className="w-16 h-16 bg-gray-800 border border-gray-600 rounded-full flex items-center justify-center">
                  <div className="w-8 h-8 bg-gray-600 rounded-full"></div>
                </div>
              </div>

              {/* Connecting Lines */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                {/* Lines from center to cloud providers */}
                <line x1="160" y1="160" x2="160" y2="40" stroke="#374151" strokeWidth="2" strokeDasharray="4,4" />
                <line x1="160" y1="160" x2="40" y2="160" stroke="#374151" strokeWidth="2" strokeDasharray="4,4" />
                <line x1="160" y1="160" x2="280" y2="160" stroke="#374151" strokeWidth="2" strokeDasharray="4,4" />
              </svg>
            </div>
          </div>

          {/* AI Models */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-gray-300 mb-6 text-center lg:text-left">
              AI Models
            </h3>
            <div className="grid grid-cols-3 gap-3">
              {aiModels.map((model, index) => (
                <div
                  key={index}
                  className="bg-gray-900 border border-gray-700 rounded-lg p-4 hover:border-gray-600 transition-colors cursor-pointer"
                >
                  <div className="flex flex-col items-center space-y-2">
                    <div className={`w-12 h-12 ${model.color} rounded-lg flex items-center justify-center text-2xl`}>
                      {model.icon}
                    </div>
                    <span className="text-xs text-gray-300 text-center leading-tight">
                      {model.name}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Connection Lines */}
        <div className="hidden lg:block relative mt-8">
          <svg className="absolute inset-0 w-full h-8 pointer-events-none">
            {/* Left to center connection */}
            <line x1="33%" y1="16" x2="50%" y2="16" stroke="#374151" strokeWidth="2" strokeDasharray="4,4" />
            {/* Center to right connection */}
            <line x1="50%" y1="16" x2="67%" y2="16" stroke="#374151" strokeWidth="2" strokeDasharray="4,4" />
            {/* Arrow indicators */}
            <polygon points="49,12 53,16 49,20" fill="#374151" />
            <polygon points="67,12 71,16 67,20" fill="#374151" />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default HowItWorksSection;