import React from 'react';

interface ExpertiseShowcaseProps {
  className?: string;
}

const ExpertiseShowcase: React.FC<ExpertiseShowcaseProps> = ({ className = '' }) => {
  return (
    <section className={`bg-black text-white py-20 lg:py-32 ${className}`}>
      <div className="container mx-auto px-6 lg:px-8">
        <div className="border border-gray-700 rounded-3xl p-12 lg:p-16 overflow-hidden">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            {/* Left Side - Expertise Cards */}
            <div className="grid grid-cols-2 gap-6">
              
              {/* Language Competency Card */}
              <div className="bg-gray-900/50 border border-gray-700 rounded-2xl p-6 space-y-4">
                <h3 className="text-lg font-medium text-center">
                  Language<br />Competency
                </h3>
                <div className="flex justify-center">
                  <div className="flex space-x-2">
                    <div className="w-8 h-2 bg-gray-600 rounded"></div>
                    <div className="w-6 h-2 bg-gray-500 rounded"></div>
                    <div className="w-10 h-2 bg-gray-400 rounded"></div>
                  </div>
                </div>
                <p className="text-sm text-gray-400 text-center leading-relaxed">
                  Native English (US or UK based) and support for over 80 languages
                </p>
              </div>

              {/* Coding and STEM Expertise Card */}
              <div className="bg-gray-900/50 border border-gray-700 rounded-2xl p-6 space-y-4">
                <h3 className="text-lg font-medium text-center">
                  Coding and STEM<br />Expertise
                </h3>
                <div className="flex justify-center">
                  <div className="w-12 h-12 border-2 border-gray-500 rounded-lg flex items-center justify-center">
                    <span className="text-gray-400 font-mono text-sm">&lt;/&gt;</span>
                  </div>
                </div>
                <p className="text-sm text-gray-400 text-center leading-relaxed">
                  Ranges from undergraduate to PhD
                </p>
              </div>

              {/* Other Domains Card */}
              <div className="bg-gray-900/50 border border-gray-700 rounded-2xl p-6 space-y-4">
                <h3 className="text-lg font-medium text-center">
                  Other Domains
                </h3>
                <div className="flex justify-center">
                  <div className="flex items-center space-x-2">
                    <div className="w-10 h-8 border-2 border-gray-500 rounded flex items-center justify-center">
                      <div className="w-4 h-4 border border-gray-500 rounded-full flex items-center justify-center">
                        <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
                      </div>
                    </div>
                    <div className="w-6 h-0.5 bg-gray-500"></div>
                  </div>
                </div>
                <p className="text-sm text-gray-400 text-center leading-relaxed">
                  Including Law, Medicine, Finance, Agriculture, etc.
                </p>
              </div>

              {/* Math Expertise Card */}
              <div className="bg-gray-900/50 border border-gray-700 rounded-2xl p-6 space-y-4">
                <h3 className="text-lg font-medium text-center">
                  Math Expertise
                </h3>
                <div className="flex justify-center">
                  <div className="flex items-center space-x-2">
                    <div className="w-6 h-6 bg-gray-600 rounded flex items-center justify-center">
                      <span className="text-white text-xs font-bold">+</span>
                    </div>
                    <div className="w-6 h-6 bg-red-600 rounded flex items-center justify-center">
                      <span className="text-white text-xs font-bold">×</span>
                    </div>
                    <div className="w-6 h-6 bg-gray-600 rounded flex items-center justify-center">
                      <span className="text-white text-xs font-bold">÷</span>
                    </div>
                  </div>
                </div>
                <p className="text-sm text-gray-400 text-center leading-relaxed">
                  Primarily PhD graduates with Math related degrees
                </p>
              </div>

            </div>

            {/* Right Side - World Maps and Statistics */}
            <div className="space-y-12">
              
              {/* Specialty Domains Map */}
              <div className="text-center">
                <div className="text-4xl lg:text-5xl font-light mb-2">20+</div>
                <div className="text-sm text-gray-400 tracking-wide uppercase mb-8">Specialty Domains</div>
                
                {/* World Map 1 - Dotted */}
                <div className="relative h-48 mb-4">
                  <svg viewBox="0 0 800 400" className="w-full h-full">
                    {/* Simplified world map using dots */}
                    {/* North America */}
                    {Array.from({ length: 200 }, (_, i) => {
                      const x = 120 + (i % 20) * 8 + Math.random() * 4;
                      const y = 80 + Math.floor(i / 20) * 8 + Math.random() * 4;
                      return (
                        <circle
                          key={`na-${i}`}
                          cx={x}
                          cy={y}
                          r="1.5"
                          fill="#8B5CF6"
                          opacity={0.6 + Math.random() * 0.4}
                        />
                      );
                    })}
                    
                    {/* Europe */}
                    {Array.from({ length: 80 }, (_, i) => {
                      const x = 380 + (i % 10) * 6 + Math.random() * 3;
                      const y = 100 + Math.floor(i / 10) * 6 + Math.random() * 3;
                      return (
                        <circle
                          key={`eu-${i}`}
                          cx={x}
                          cy={y}
                          r="1.5"
                          fill="#8B5CF6"
                          opacity={0.6 + Math.random() * 0.4}
                        />
                      );
                    })}
                    
                    {/* Asia */}
                    {Array.from({ length: 150 }, (_, i) => {
                      const x = 500 + (i % 15) * 8 + Math.random() * 4;
                      const y = 120 + Math.floor(i / 15) * 8 + Math.random() * 4;
                      return (
                        <circle
                          key={`asia-${i}`}
                          cx={x}
                          cy={y}
                          r="1.5"
                          fill="#8B5CF6"
                          opacity={0.6 + Math.random() * 0.4}
                        />
                      );
                    })}
                  </svg>
                </div>
                
                <div className="flex items-center justify-center space-x-2 text-xs text-gray-500">
                  <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  <span>Scale Smart workspace also available</span>
                </div>
              </div>

              {/* Languages Map */}
              <div className="text-center">
                <div className="text-4xl lg:text-5xl font-light mb-2">80+</div>
                <div className="text-sm text-gray-400 tracking-wide uppercase mb-8">Languages</div>
                
                {/* World Map 2 - More distributed */}
                <div className="relative h-48 mb-4">
                  <svg viewBox="0 0 800 400" className="w-full h-full">
                    {/* More global distribution */}
                    {Array.from({ length: 400 }, (_, i) => {
                      const x = 50 + Math.random() * 700;
                      const y = 80 + Math.random() * 240;
                      const isLand = (x > 100 && x < 300 && y > 80 && y < 200) || // North America
                                    (x > 350 && x < 450 && y > 100 && y < 180) || // Europe
                                    (x > 480 && x < 650 && y > 120 && y < 220) || // Asia
                                    (x > 500 && x < 600 && y > 240 && y < 300) || // Australia
                                    (x > 200 && x < 350 && y > 220 && y < 320); // South America
                      
                      if (!isLand) return null;
                      
                      return (
                        <circle
                          key={`lang-${i}`}
                          cx={x}
                          cy={y}
                          r="1.5"
                          fill="#06B6D4"
                          opacity={0.6 + Math.random() * 0.4}
                        />
                      );
                    })}
                  </svg>
                </div>
                
                <div className="flex items-center justify-center space-x-2 text-xs text-gray-500">
                  <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>
                  <span>Notable Scale Global Presence</span>
                </div>
              </div>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default ExpertiseShowcase;