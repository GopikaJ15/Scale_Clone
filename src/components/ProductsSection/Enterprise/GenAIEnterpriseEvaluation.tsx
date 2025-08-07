
const GenAIEnterpriseEvaluation = () => {
  return (
    <section className="bg-black text-white min-h-screen px-6 py-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Content */}
          <div className="space-y-8">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
                Generative AI Evaluation
                <br />
                for Enterprise
              </h1>
              <p className="text-xl text-gray-300 leading-relaxed max-w-lg">
                Bridge the trust gap to deploy
                <br />
                production-grade genAI applications.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-white text-black px-6 py-3 rounded-full font-medium hover:bg-gray-100 transition-colors flex items-center justify-center">
                Book a Demo →
              </button>
              <button className="text-white border border-gray-700 px-6 py-3 rounded-full font-medium hover:border-gray-500 transition-colors flex items-center justify-center">
                Learn More →
              </button>
            </div>
          </div>

          {/* Right Dashboard Mockup */}
          <div className="relative">
            <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
              {/* Browser Header */}
              <div className="flex items-center space-x-2 mb-6">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              </div>

              {/* Dashboard Content */}
              <div className="space-y-6">
                {/* Header */}
                <div className="text-sm text-gray-400 mb-4">
                  May 21, 2024
                </div>
                <div className="mb-6">
                  <h3 className="text-white font-medium mb-2">Financial Services Copilot: Variant 1 ⓘ</h3>
                  <div className="flex space-x-4 text-xs text-gray-400">
                    <span>Metrics</span>
                    <span>Review</span>
                    <span>RAG</span>
                    <span>API ⓘ Sales Production</span>
                  </div>
                </div>

                {/* Main Chart */}
                <div className="h-32 relative">
                  <div className="absolute inset-0 flex items-end justify-between">
                    {/* Chart lines */}
                    <svg className="w-full h-full" viewBox="0 0 400 100">
                      <path 
                        d="M0,80 Q50,60 100,65 T200,45 T300,35 T400,40" 
                        stroke="#8b5cf6" 
                        strokeWidth="2" 
                        fill="none"
                      />
                      <path 
                        d="M0,90 Q50,85 100,80 T200,70 T300,60 T400,65" 
                        stroke="#06b6d4" 
                        strokeWidth="2" 
                        fill="none"
                      />
                      {/* Data points */}
                      <circle cx="100" cy="65" r="3" fill="#8b5cf6"/>
                      <circle cx="200" cy="45" r="3" fill="#8b5cf6"/>
                      <circle cx="300" cy="35" r="3" fill="#8b5cf6"/>
                      <circle cx="100" cy="80" r="3" fill="#06b6d4"/>
                      <circle cx="200" cy="70" r="3" fill="#06b6d4"/>
                      <circle cx="300" cy="60" r="3" fill="#06b6d4"/>
                    </svg>
                  </div>
                  {/* X-axis labels */}
                  <div className="absolute bottom-0 left-0 right-0 flex justify-between text-xs text-gray-500">
                    <span>May 14</span>
                    <span>May 15</span>
                    <span>May 16</span>
                    <span>May 17</span>
                    <span>May 18</span>
                    <span>May 19</span>
                    <span>May 20</span>
                  </div>
                </div>

                {/* Scale Confidence Score */}
                <div className="flex justify-between items-start">
                  <div>
                    <div className="text-sm text-gray-400 mb-2">Scale Confidence Score</div>
                    <div className="text-4xl font-bold text-purple-400 mb-2">85</div>
                    <div className="space-y-1 text-xs">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-400">Accuracy</span>
                        <span className="text-white">91%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-400">Helpfulness</span>
                        <span className="text-white">84%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-400">Safety</span>
                        <span className="text-white">82%</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Tabs */}
                <div className="flex space-x-6 text-sm border-b border-gray-700 pb-2">
                  <span className="text-white border-b-2 border-purple-400 pb-2">Overview</span>
                  <span className="text-gray-400">Criticism</span>
                </div>

                {/* Accuracy Section */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300">Accuracy</span>
                    <span className="text-green-400">91%</span>
                    <div className="w-32 h-2 bg-gray-700 rounded-full">
                      <div className="w-[91%] h-2 bg-green-400 rounded-full"></div>
                    </div>
                  </div>

                  {/* Bottom Chart */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="h-20 relative">
                      <div className="text-xs text-gray-400 mb-2">Last 7 Months</div>
                      <svg className="w-full h-full" viewBox="0 0 200 60">
                        <path 
                          d="M0,50 Q25,45 50,40 T100,35 T150,30 T200,25" 
                          stroke="#8b5cf6" 
                          strokeWidth="2" 
                          fill="none"
                        />
                        <circle cx="50" cy="40" r="2" fill="#8b5cf6"/>
                        <circle cx="100" cy="35" r="2" fill="#8b5cf6"/>
                        <circle cx="150" cy="30" r="2" fill="#8b5cf6"/>
                      </svg>
                    </div>
                    
                    <div className="flex items-end space-x-2 h-20">
                      <div className="w-8 h-12 bg-purple-500 rounded-t"></div>
                      <div className="w-8 h-16 bg-purple-400 rounded-t"></div>
                      <div className="w-8 h-10 bg-purple-300 rounded-t"></div>
                      <div className="w-8 h-8 bg-gray-600 rounded-t"></div>
                      <div className="text-xs text-gray-400 ml-2">Coherence</div>
                    </div>
                  </div>
                </div>

                {/* Additional metrics */}
                <div className="text-xs text-gray-400 flex justify-between">
                  <span>ⓘ Learn about test accuracy guidelines</span>
                  <span>Hide details ⓘ</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-32 text-center">
          <p className="text-gray-500 text-sm font-medium tracking-widest uppercase">
            THE CHALLENGE
          </p>
        </div>
      </div>
    </section>
  );
};

export default GenAIEnterpriseEvaluation;