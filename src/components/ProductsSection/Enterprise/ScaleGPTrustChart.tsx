import { Check } from 'lucide-react';

const ScaleGPTrustChart = () => {
  return (
    <section className="bg-black text-white min-h-screen px-6 py-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Chart Section */}
          <div className="relative">
            {/* Header */}
            <div className="text-center mb-8">
              <p className="text-gray-300 text-lg">
                With Scale GP, enterprises can move faster and safer
              </p>
            </div>

            {/* Chart Container */}
            <div className="bg-gray-900 rounded-2xl p-8 border border-gray-800 relative">
              {/* Y-axis label */}
              <div className="absolute left-4 top-1/2 transform -rotate-90 -translate-y-1/2 text-sm text-gray-400 font-medium tracking-wider">
                PERFORMANCE
              </div>
              
              {/* Chart area */}
              <div className="ml-12 relative h-80">
                {/* Grid lines */}
                <div className="absolute inset-0">
                  <div className="absolute top-0 left-0 right-0 h-px bg-gray-800"></div>
                  <div className="absolute top-1/4 left-0 right-0 h-px bg-gray-800"></div>
                  <div className="absolute top-1/2 left-0 right-0 h-px bg-gray-800 border-dashed"></div>
                  <div className="absolute top-3/4 left-0 right-0 h-px bg-gray-800"></div>
                  <div className="absolute bottom-0 left-0 right-0 h-px bg-gray-800"></div>
                </div>

                {/* Trust label */}
                <div className="absolute top-4 left-8 text-white font-semibold text-lg">
                  TRUST
                </div>

                {/* Minimum trust threshold line */}
                <div className="absolute left-0 right-0" style={{ top: '60%' }}>
                  <div className="border-t border-dashed border-gray-600 relative">
                    <span className="absolute -left-8 -top-3 text-xs text-gray-400">
                      Minimum trust threshold
                      <br />
                      for successful deployment
                    </span>
                  </div>
                </div>

                {/* Main curve - Scale GP */}
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 320">
                  <path
                    d="M30,280 Q80,260 120,240 T200,200 T280,160 T360,120"
                    stroke="#8b5cf6"
                    strokeWidth="3"
                    fill="none"
                    className="drop-shadow-lg"
                  />
                  
                  {/* Data points on Scale GP curve */}
                  <circle cx="60" cy="270" r="4" fill="#8b5cf6" />
                  <circle cx="120" cy="240" r="4" fill="#8b5cf6" />
                  <circle cx="180" cy="210" r="4" fill="#8b5cf6" />
                  <circle cx="240" cy="180" r="4" fill="#8b5cf6" />
                  <circle cx="300" cy="150" r="4" fill="#8b5cf6" />
                  <circle cx="360" cy="120" r="4" fill="#8b5cf6" />
                </svg>

                {/* Independent curve */}
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 320">
                  <path
                    d="M30,300 Q100,290 180,280 T300,270 T380,260"
                    stroke="#64748b"
                    strokeWidth="2"
                    fill="none"
                    strokeDasharray="5,5"
                  />
                </svg>

                {/* Data point labels */}
                <div className="absolute bottom-16 left-8 text-xs text-gray-400">
                  Set up Knowledge
                  <br />
                  Base Ingestion
                </div>
                
                <div className="absolute bottom-24 left-24 text-xs text-gray-400">
                  Parsing &
                  <br />
                  Chunking
                </div>

                <div className="absolute bottom-32 left-40 text-xs text-gray-400">
                  Customize embedding,
                  <br />
                  search, re-ranking
                </div>

                <div className="absolute bottom-40 left-56 text-xs text-gray-400">
                  Supervised Fine Tuning
                </div>

                <div className="absolute bottom-48 left-72 text-xs text-gray-400">
                  Agent & Tool
                  <br />
                  Integration
                </div>

                <div className="absolute bottom-56 right-24 text-xs text-gray-400">
                  Production
                  <br />
                  Deployment
                </div>

                <div className="absolute top-16 right-8 text-xs text-gray-400">
                  Continuous
                  <br />
                  Improvement
                </div>

                <div className="absolute bottom-8 right-16 text-xs text-gray-400">
                  Pilot Deployment
                </div>

                {/* Legend */}
                <div className="absolute bottom-4 right-4 flex items-center space-x-4 text-xs">
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-0.5 bg-purple-500"></div>
                    <span className="text-purple-400">With Scale GP</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-0.5 bg-gray-500 border-dashed"></div>
                    <span className="text-gray-400">Independently</span>
                  </div>
                </div>
              </div>

              {/* X-axis label */}
              <div className="text-center mt-4">
                <span className="text-sm text-purple-400 font-medium tracking-wider">TIME</span>
              </div>
            </div>
          </div>

          {/* Right Benefits Section */}
          <div className="space-y-12">
            
            {/* Get Trusted Insights */}
            <div className="flex items-start space-x-4">
              <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <Check className="w-4 h-4 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-semibold mb-3">Get Trusted Insights</h3>
                <p className="text-gray-300 text-lg leading-relaxed">
                  Use the trusted evaluation and benchmarking system for enterprise-grade GenAI.
                </p>
              </div>
            </div>

            {/* Ensure Safety and Reliability */}
            <div className="flex items-start space-x-4">
              <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <Check className="w-4 h-4 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-semibold mb-3">Ensure Safety and Reliability</h3>
                <p className="text-gray-300 text-lg leading-relaxed">
                  Avoid bias, hallucinations, poor accuracy, harmful responses, and malicious behavior.
                </p>
              </div>
            </div>

            {/* Monitor for Peace of Mind */}
            <div className="flex items-start space-x-4">
              <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <Check className="w-4 h-4 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-semibold mb-3">Monitor for Peace of Mind</h3>
                <p className="text-gray-300 text-lg leading-relaxed">
                  Keep track of latency and cost and get alerted for any issues or regressions.
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default ScaleGPTrustChart;