import React from 'react';
import { Cpu } from 'lucide-react';

interface Resource {
  type: string;
  title: string;
  subtitle: string;
  visual: React.ReactNode;
  link?: string;
}

const DataEngineResources: React.FC = () => {
  const resources: Resource[] = [
    {
      type: "WEBINAR",
      title: "Upgrading Your Fleet into an AV Data Engine",
      subtitle: "Data Engine",
      visual: (
        <div className="relative w-full h-48 bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg overflow-hidden flex items-center justify-center">
          <div className="text-4xl font-bold text-white mb-4">
            Upgrading Your Fleet<br />
            into an AV Data Engine
          </div>
          <div className="absolute bottom-4 left-4 flex space-x-2">
            <div className="w-10 h-10 bg-gray-600 rounded-full flex items-center justify-center">
              <div className="w-6 h-6 bg-gray-400 rounded-full"></div>
            </div>
            <div className="w-10 h-10 bg-gray-600 rounded-full flex items-center justify-center">
              <div className="w-6 h-6 bg-gray-400 rounded-full"></div>
            </div>
          </div>
        </div>
      )
    },
    {
      type: "Guides",
      title: "The Authoritative Guide",
      subtitle: "Guides",
      visual: (
        <div className="relative w-full h-48 bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg overflow-hidden flex items-center justify-center">
          <div className="relative">
            <Cpu className="w-24 h-24 text-gray-400" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-4 h-4 bg-gray-600 rounded-full"></div>
            </div>
          </div>
        </div>
      )
    },
    {
      type: "Customer Case Study",
      title: "Nuro",
      subtitle: "Customer Case Study",
      visual: (
        <div className="relative w-full h-48 bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg overflow-hidden flex items-center justify-center">
          <div className="text-right">
            <div className="text-2xl font-light text-white mb-2">scale</div>
            <div className="text-4xl font-bold text-white">×</div>
            <div className="text-3xl font-bold text-white mt-2">nuro</div>
          </div>
        </div>
      )
    }
  ];

  return (
    <div className="bg-black text-white py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="text-sm font-medium text-gray-400 tracking-widest uppercase mb-4">
            RESOURCES
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Learn More About the Data Engine
          </h2>
        </div>

        {/* Resources Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {resources.map((resource, index) => (
            <div 
              key={index}
              className="group cursor-pointer"
            >
              {/* Card Container */}
              <div className="bg-gray-900 rounded-2xl overflow-hidden transition-all duration-300 group-hover:scale-105 group-hover:shadow-2xl group-hover:shadow-purple-500/10">
                {/* Visual Content */}
                <div className="relative">
                  {resource.visual}
                  
                  {/* Type Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="text-xs font-medium text-gray-400 tracking-wider uppercase">
                      {resource.type}
                    </span>
                  </div>
                </div>

                {/* Text Content */}
                <div className="p-6 space-y-3">
                  <div className="text-sm text-gray-400 font-medium">
                    {resource.subtitle}
                  </div>
                  <h3 className="text-2xl font-bold text-white group-hover:text-gray-200 transition-colors">
                    {resource.title}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DataEngineResources;