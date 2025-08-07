import React from 'react';

const EvaluationSection: React.FC = () => {
  return (
    <section className="bg-black text-white min-h-screen flex items-center py-20 px-6">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Logo and Title */}
            <div className="flex items-center space-x-4 mb-8">
              {/* 3D Cube Logo */}
              <div className="relative w-16 h-16">
                <div className="absolute inset-0">
                  {/* Cube faces with gradient colors */}
                  <div className="absolute inset-0 transform rotate-12 perspective-1000">
                    {/* Front face */}
                    <div className="absolute w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 transform rotateY-15 rotateX-15 shadow-lg"></div>
                    {/* Top face */}
                    <div className="absolute w-12 h-12 bg-gradient-to-br from-purple-400 to-purple-600 transform -translate-y-2 translate-x-2 skew-x-15 skew-y-15 shadow-lg"></div>
                    {/* Right face */}
                    <div className="absolute w-12 h-12 bg-gradient-to-br from-teal-400 to-teal-600 transform translate-x-10 translate-y-2 skew-x-15 skew-y-15 shadow-lg"></div>
                  </div>
                </div>
              </div>
              
              {/* Scale branding */}
              <div className="flex items-center space-x-3">
                <span className="text-2xl font-light text-gray-400">scale</span>
                <h1 className="text-5xl font-bold">Evaluation</h1>
              </div>
            </div>

            {/* Description */}
            <p className="text-xl text-gray-300 leading-relaxed max-w-lg">
              Trusted evaluation for LLM capabilities and safety
            </p>

            {/* CTA Button */}
            <button className="bg-white text-black px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-300 flex items-center space-x-2 group">
              <span>Book a Demo</span>
              <span className="transform group-hover:translate-x-1 transition-transform duration-300">→</span>
            </button>
          </div>

          {/* Right Dashboard Mockup */}
          <div className="relative">
            {/* Browser Window Frame */}
            <div className="bg-gray-900 rounded-2xl shadow-2xl overflow-hidden border border-gray-700">
              {/* Browser Header */}
              <div className="bg-gray-800 px-4 py-3 flex items-center space-x-2 border-b border-gray-700">
                <div className="flex space-x-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>
              </div>

              {/* Dashboard Content */}
              <div className="bg-gray-900 p-6">
                {/* Header */}
                <div className="flex justify-between items-center mb-6">
                  <div className="flex items-center space-x-4">
                    <span className="text-white font-semibold">scale</span>
                  </div>
                  <div className="text-white font-semibold">Performance</div>
                </div>

                {/* Evaluation Sidebar */}
                <div className="grid grid-cols-4 gap-6">
                  <div className="space-y-4">
                    <div className="text-gray-400 text-sm">Evaluation</div>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2 text-gray-300 text-sm">
                        <div className="w-4 h-4 bg-blue-500 rounded"></div>
                        <span>Evaluation runs</span>
                      </div>
                      <div className="flex items-center space-x-2 text-gray-300 text-sm">
                        <div className="w-4 h-4 bg-purple-500 rounded"></div>
                        <span>Evaluation metrics</span>
                      </div>
                      <div className="flex items-center space-x-2 text-gray-300 text-sm">
                        <div className="w-4 h-4 bg-teal-500 rounded"></div>
                        <span>Test sets</span>
                      </div>
                      <div className="flex items-center space-x-2 text-gray-300 text-sm">
                        <div className="w-4 h-4 bg-green-500 rounded"></div>
                        <span>Models</span>
                      </div>
                    </div>
                  </div>

                  {/* Performance Metrics */}
                  <div className="col-span-3">
                    {/* Top Metrics Row */}
                    <div className="grid grid-cols-3 gap-4 mb-6">
                      <div className="bg-gray-800 rounded-lg p-4">
                        <div className="text-gray-400 text-xs mb-1">HelixSynth-10k v1.0</div>
                        <div className="text-gray-400 text-xs mb-2">Overall (average)</div>
                        <div className="text-2xl font-bold text-yellow-400">62%</div>
                        <div className="text-xs text-gray-500">+2.1%</div>
                      </div>
                      <div className="bg-gray-800 rounded-lg p-4">
                        <div className="text-gray-400 text-xs mb-1">Overall (average)</div>
                        <div className="text-2xl font-bold text-yellow-400">4.09</div>
                        <div className="text-xs text-gray-500">+0.3</div>
                      </div>
                      <div className="bg-gray-800 rounded-lg p-4">
                        <div className="text-gray-400 text-xs mb-1">Baseline v1.0</div>
                        <div className="text-gray-400 text-xs mb-1">Ranking win rate (average)</div>
                        <div className="text-gray-400 text-xs mb-2">Overall (average)</div>
                        <div className="flex items-center space-x-4">
                          <div>
                            <div className="text-2xl font-bold text-blue-400">38%</div>
                            <div className="text-xs text-gray-500">-1.2%</div>
                          </div>
                          <div>
                            <div className="text-2xl font-bold text-blue-400">3.83</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Chart Area */}
                    <div className="bg-gray-800 rounded-lg p-4 mb-4">
                      <div className="h-32 relative">
                        {/* Simulated Chart */}
                        <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between h-full">
                          <div className="flex flex-col h-full justify-end space-y-1">
                            <div className="bg-purple-500 h-16 w-8 rounded-t"></div>
                            <div className="bg-blue-500 h-12 w-8 rounded-t"></div>
                          </div>
                          <div className="flex flex-col h-full justify-end space-y-1">
                            <div className="bg-purple-500 h-20 w-8 rounded-t"></div>
                            <div className="bg-blue-500 h-16 w-8 rounded-t"></div>
                          </div>
                          <div className="flex flex-col h-full justify-end space-y-1">
                            <div className="bg-purple-500 h-18 w-8 rounded-t"></div>
                            <div className="bg-blue-500 h-14 w-8 rounded-t"></div>
                          </div>
                        </div>
                        <div className="absolute top-2 right-2 text-xs text-gray-400">
                          Preference distribution
                        </div>
                      </div>
                    </div>

                    {/* Bottom Chart Section */}
                    <div className="bg-gray-800 rounded-lg p-4">
                      <div className="text-gray-400 text-sm mb-2">Slices</div>
                      <div className="text-gray-400 text-xs mb-4">Preference distribution by domain, worst to best</div>
                      
                      <div className="flex justify-between items-end h-24">
                        {[1, 2, 3, 4, 5, 6, 7].map((item, index) => (
                          <div key={item} className="flex flex-col items-center space-y-1">
                            <div className="flex flex-col space-y-px">
                              <div className={`w-6 h-8 rounded-t ${index < 3 ? 'bg-purple-500' : index < 5 ? 'bg-blue-500' : 'bg-teal-500'}`}></div>
                              <div className={`w-6 h-6 ${index < 3 ? 'bg-purple-400' : index < 5 ? 'bg-blue-400' : 'bg-teal-400'}`}></div>
                              <div className={`w-6 h-4 rounded-b ${index < 3 ? 'bg-purple-300' : index < 5 ? 'bg-blue-300' : 'bg-teal-300'}`}></div>
                            </div>
                            <div className="text-xs text-gray-500 transform -rotate-45">
                              Domain
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Legend */}
                      <div className="flex justify-end mt-4 space-x-4 text-xs">
                        <div className="flex items-center space-x-1">
                          <div className="w-2 h-2 bg-blue-500 rounded"></div>
                          <span className="text-gray-400">Baseline Evo-7b</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <div className="w-2 h-2 bg-purple-500 rounded"></div>
                          <span className="text-gray-400">Ranking preference</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <div className="w-2 h-2 bg-teal-500 rounded"></div>
                          <span className="text-gray-400">HelixSynth model v1.0</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EvaluationSection;