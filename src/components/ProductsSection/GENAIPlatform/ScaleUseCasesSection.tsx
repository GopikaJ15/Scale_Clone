import React from 'react';
import { ArrowRight } from 'lucide-react';

const ScaleUseCasesSection: React.FC = () => {
  return (
    <div className="bg-black text-white py-20">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* AI Customer Service Agent */}
          <div className="space-y-6">
            {/* Interface Mock */}
            <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
              <div className="space-y-4">
                {/* Header */}
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-white">AI-Powered Customer Service Agent</h3>
                </div>
                
                {/* Stats Row */}
                <div className="grid grid-cols-3 gap-4 py-4">
                  <div>
                    <div className="text-xs text-gray-400 mb-1">Active Users</div>
                    <div className="text-2xl font-bold text-white">1,234</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-400 mb-1">Satisfaction Rate</div>
                    <div className="text-2xl font-bold text-white">98.7%</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-400 mb-1">Revenue Impact</div>
                    <div className="text-2xl font-bold text-white">$1.2M</div>
                  </div>
                </div>

                {/* Chat Interface */}
                <div className="space-y-3">
                  <div className="text-xs text-gray-400 mb-2">Recent Interaction Flow</div>
                  
                  {/* Chat Messages */}
                  <div className="space-y-2">
                    <div className="flex items-start space-x-2">
                      <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center text-xs">CS</div>
                      <div className="flex-1">
                        <div className="bg-gray-800 rounded-lg p-3 text-sm">
                          Customer: "Hi, I have trouble accessing my premium features. Can you help?"
                        </div>
                        <div className="bg-blue-600 rounded-lg p-3 text-sm mt-2">
                          Agent: "I'd be glad to help! Let me check your account status first..."
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-2">
                      <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center text-xs">AI</div>
                      <div className="flex-1">
                        <div className="bg-gray-800 rounded-lg p-3 text-sm">
                          Steve: "Oh I see this account has issues to your account billing..."
                        </div>
                        <div className="bg-green-600 rounded-lg p-3 text-sm mt-2">
                          Response suggested
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-white">AI Customer Service Agent</h2>
              <p className="text-gray-300 leading-relaxed">
                Agents automate complex customer service interactions with omnichannel support.
              </p>
              <button className="flex items-center space-x-2 text-orange-400 hover:text-orange-300 transition-colors">
                <span>Learn More</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Agentic Legal Document Review */}
          <div className="space-y-6">
            {/* Interface Mock */}
            <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
              <div className="space-y-4">
                {/* Header */}
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-white">AI Legal Assistant</h3>
                  <div className="flex space-x-2">
                    <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
                    <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
                    <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
                  </div>
                </div>

                {/* Document Analysis */}
                <div className="space-y-3">
                  <div className="text-sm font-medium text-white">Document Analysis</div>
                  <div className="bg-purple-500 rounded-full h-2 mb-4">
                    <div className="bg-purple-600 h-2 rounded-full w-3/4"></div>
                  </div>

                  <div className="bg-gray-800 rounded-lg p-4">
                    <div className="text-xs text-gray-400 mb-2">Document Preview</div>
                    <div className="space-y-2 text-sm text-gray-300">
                      <div className="h-2 bg-gray-700 rounded w-full"></div>
                      <div className="h-2 bg-gray-700 rounded w-5/6"></div>
                      <div className="h-2 bg-gray-700 rounded w-4/6"></div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="text-xs text-gray-400">Key Findings</div>
                    <div className="bg-gray-800 rounded-lg p-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-white">Merger Agreement - NetCorp and InnovaCo</span>
                        <span className="bg-blue-600 text-xs px-2 py-1 rounded">High Priority</span>
                      </div>
                      <div className="text-xs text-gray-400 mt-2">
                        Contract contains liability clauses requiring immediate attention...
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-white">Agentic Legal Document Review</h2>
              <p className="text-gray-300 leading-relaxed">
                Streamline your legal document review process with advanced reasoning agents.
              </p>
              <button className="flex items-center space-x-2 text-orange-400 hover:text-orange-300 transition-colors">
                <span>Learn More</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Investment Due Diligence */}
          <div className="space-y-6">
            {/* Interface Mock */}
            <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
              <div className="space-y-4">
                {/* Header */}
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-white">Due Diligence Copilot</h3>
                  <div className="text-xs text-gray-400">Portfolio • Reports • Market • Metrics</div>
                </div>

                {/* Active Projects */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-white">Active Due Diligence Projects</span>
                    <span className="text-xs text-gray-400">AI-Generated Insights</span>
                  </div>

                  <div className="space-y-2">
                    <div className="bg-gray-800 rounded-lg p-3">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-white">Fintech Startup B</span>
                        <span className="bg-yellow-500 text-xs px-2 py-1 rounded text-black">In Progress</span>
                      </div>
                      <div className="text-xs text-gray-400">
                        AI Analysis has identified competitive differentiation in blockchain infrastructure. Key findings suggest strong technical moat...
                      </div>
                    </div>

                    <div className="bg-gray-800 rounded-lg p-3">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-white">Market Position Analysis</span>
                        <span className="bg-blue-500 text-xs px-2 py-1 rounded">Complete</span>
                      </div>
                      <div className="text-xs text-gray-400">
                        Based on 40+ market reports, company is positioned for rapid growth in emerging fintech sector...
                      </div>
                    </div>
                  </div>

                  {/* Data Sources */}
                  <div className="space-y-2">
                    <div className="text-xs text-gray-400">Data Upload / Connection</div>
                    <div className="text-sm font-medium text-white">Connect Your Data Sources</div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="bg-gray-800 rounded p-2 text-xs text-center text-gray-300">Financial Reports</div>
                      <div className="bg-gray-800 rounded p-2 text-xs text-center text-gray-300">Market Research</div>
                    </div>
                  </div>

                  {/* Legal Compliance */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-400">Legal Compliance Check</span>
                      <span className="bg-blue-500 text-xs px-2 py-1 rounded">Active</span>
                    </div>
                    <div className="text-xs text-gray-300">
                      AI-generated models run board compliance research with GRM verification and legal expertise including business intelligence...
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-white">Investment Due Diligence</h2>
              <p className="text-gray-300 leading-relaxed">
                Accelerate due diligence for equity investments, M&A, and VC investment.
              </p>
              <button className="flex items-center space-x-2 text-orange-400 hover:text-orange-300 transition-colors">
                <span>Learn More</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ScaleUseCasesSection;