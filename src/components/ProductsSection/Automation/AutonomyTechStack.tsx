import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';

interface DataType {
  id: string;
  label: string;
  isActive: boolean;
}

const AutonomyTechStack: React.FC = () => {
  const [activeDataType, setActiveDataType] = useState<string>('3d');
  
  const dataTypes: DataType[] = [
    { id: '3d', label: '3D', isActive: true },
    { id: 'image', label: 'Image', isActive: false },
    { id: 'mapping', label: 'Mapping', isActive: false },
    { id: 'text', label: 'Text', isActive: false },
    { id: 'audio', label: 'Audio', isActive: false },
  ];

  const handleDataTypeClick = (id: string) => {
    setActiveDataType(id);
  };

  return (
    <div className="bg-black text-white min-h-screen py-16 px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="inline-block bg-gray-800 text-gray-300 px-4 py-2 rounded-full text-sm font-medium tracking-wider uppercase mb-8">
            Autonomy Tech Stack
          </div>
          <h1 className="text-5xl md:text-6xl font-light tracking-tight">
            How to Build Autonomy
          </h1>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Side - LiDAR Visualization */}
          <div className="relative">
            <div className="bg-gray-900 rounded-2xl p-8 overflow-hidden min-h-[500px] flex items-center justify-center">
              {/* LiDAR Point Cloud Visualization */}
              <div className="relative w-full h-full">
                {/* Simulated LiDAR point cloud with SVG */}
                <svg 
                  viewBox="0 0 600 400" 
                  className="w-full h-full"
                  style={{ filter: 'drop-shadow(0 0 20px rgba(255, 255, 255, 0.1))' }}
                >
                  {/* Background circular patterns */}
                  {[...Array(8)].map((_, i) => (
                    <circle
                      key={`circle-${i}`}
                      cx="300"
                      cy="200"
                      r={30 + i * 25}
                      fill="none"
                      stroke="rgba(255, 255, 255, 0.1)"
                      strokeWidth="1"
                      className="animate-pulse"
                      style={{ animationDelay: `${i * 0.2}s` }}
                    />
                  ))}
                  
                  {/* LiDAR points */}
                  {[...Array(400)].map((_, i) => {
                    const angle = (i / 400) * Math.PI * 2 * 3;
                    const radius = 50 + (i % 150);
                    const x = 300 + Math.cos(angle) * radius * (0.5 + Math.sin(i * 0.1) * 0.3);
                    const y = 200 + Math.sin(angle) * radius * (0.3 + Math.cos(i * 0.1) * 0.2);
                    const intensity = Math.random();
                    
                    return (
                      <circle
                        key={`point-${i}`}
                        cx={x}
                        cy={y}
                        r={intensity * 2 + 0.5}
                        fill={intensity > 0.7 ? '#facc15' : intensity > 0.4 ? '#ffffff' : 'rgba(255, 255, 255, 0.6)'}
                        className="animate-pulse"
                        style={{ animationDelay: `${Math.random() * 2}s` }}
                      />
                    );
                  })}

                  {/* Highlighted objects/areas in yellow */}
                  <rect x="200" y="120" width="40" height="60" fill="none" stroke="#facc15" strokeWidth="2" rx="4" />
                  <rect x="350" y="180" width="35" height="45" fill="none" stroke="#facc15" strokeWidth="2" rx="4" />
                  <rect x="140" y="200" width="50" height="30" fill="none" stroke="#facc15" strokeWidth="2" rx="4" />
                  <rect x="420" y="140" width="30" height="40" fill="none" stroke="#facc15" strokeWidth="2" rx="4" />
                </svg>
                
                {/* Overlay scanning effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent transform -skew-x-12 animate-pulse"></div>
              </div>
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-light mb-6">
                Supported Data
              </h2>
              <p className="text-gray-300 text-lg leading-relaxed mb-8">
                Best-in-class data to fuel autonomy
              </p>
            </div>

            {/* Data Type Pills */}
            <div className="flex flex-wrap gap-3 mb-8">
              {dataTypes.map((dataType) => (
                <button
                  key={dataType.id}
                  onClick={() => handleDataTypeClick(dataType.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    activeDataType === dataType.id
                      ? 'bg-white text-black'
                      : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                  }`}
                >
                  {dataType.label}
                </button>
              ))}
            </div>

            {/* Description */}
            <div className="space-y-6">
              <p className="text-gray-300 text-lg leading-relaxed">
                Scale has pioneered in the data labeling industry by combining 
                AI-based techniques with human-in-the-loop, delivering labeled 
                data at unprecedented quality, scalability, and efficiency.
              </p>

              {/* CTA Button */}
              <button className="inline-flex items-center bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-300 group">
                Label My Data
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AutonomyTechStack;