import { Check } from 'lucide-react';

const MeasureYourAI = () => {
  return (
    <section className="bg-black text-white py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Measure your AI
            </h2>
            
            <div className="flex items-start gap-4">
              <Check className="w-6 h-6 text-green-400 mt-1 flex-shrink-0" />
              <p className="text-gray-300 text-lg leading-relaxed">
                Automatically test your GenAI system against auto-generated evaluation datasets as well as against Scale's industry leading proprietary benchmark datasets.
              </p>
            </div>
          </div>

          {/* Right Dashboard Mockup */}
          <div className="relative">
            {/* Browser Window Frame */}
            <div className="bg-gray-800 rounded-t-xl p-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              </div>
            </div>

            {/* Dashboard Content */}
            <div className="bg-gray-900 rounded-b-xl p-8 space-y-6">
              {/* Header */}
              <div>
                <h3 className="text-xl font-semibold mb-2">Financial Services Copilot</h3>
                <p className="text-gray-400 text-sm">
                  An internal chatbot assisting financial services professionals make better decisions and collaborate more efficiently.
                </p>
              </div>

              {/* Score Section */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-lg font-medium">Scale Confidence Score: <span className="text-blue-400">85</span></h4>
                    <p className="text-gray-400 text-sm mt-1">
                      You are outranking 60% of all financial companies in the financial industry
                    </p>
                  </div>
                  
                  {/* Chart */}
                  <div className="w-48 h-16 relative">
                    <div className="flex items-end justify-center h-full gap-1">
                      {/* Blue bars (left side) */}
                      {[8, 12, 16, 20, 24, 28, 32, 36, 28, 24, 20].map((height, i) => (
                        <div 
                          key={i} 
                          className="w-2 bg-blue-500" 
                          style={{ height: `${height}px` }}
                        />
                      ))}
                      {/* White bars (right side) */}
                      {[20, 16, 12, 8, 4, 8, 12, 16, 12, 8, 4].map((height, i) => (
                        <div 
                          key={i + 11} 
                          className="w-2 bg-gray-400" 
                          style={{ height: `${height}px` }}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <p className="text-gray-400 text-sm flex items-center gap-2">
                  <span className="w-2 h-2 bg-gray-500 rounded-full"></span>
                  This is how your score has been built
                </p>
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-3 gap-6">
                <div>
                  <p className="text-gray-400 text-xs mb-2">Accuracy</p>
                  <div className="bg-gray-800 rounded-full h-2 mb-1">
                    <div className="bg-blue-500 h-2 rounded-full" style={{ width: '85%' }}></div>
                  </div>
                  <p className="text-xs text-gray-400">Scale AI Average</p>
                </div>
                
                <div>
                  <p className="text-gray-400 text-xs mb-2">Helpfulness</p>
                  <div className="bg-gray-800 rounded-full h-2 mb-1">
                    <div className="bg-purple-500 h-2 rounded-full" style={{ width: '90%' }}></div>
                  </div>
                  <p className="text-xs text-gray-400">Scale AI Average</p>
                </div>
                
                <div>
                  <p className="text-gray-400 text-xs mb-2">Safety</p>
                  <div className="bg-gray-800 rounded-full h-2 mb-1">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: '95%' }}></div>
                  </div>
                  <p className="text-xs text-gray-400">Scale AI Average</p>
                </div>
              </div>

              <p className="text-gray-400 text-sm flex items-center gap-2 pt-4">
                <span className="w-2 h-2 bg-gray-500 rounded-full"></span>
                Best performing
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MeasureYourAI;