import React from 'react';
import { Check, Home, Brain, Database, Settings, Play, Users } from 'lucide-react';

const CustomModelBuilderSection: React.FC = () => {
  return (
    <div className="bg-black text-white min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Content */}
          <div className="space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold leading-tight">
              Custom Model Builder
            </h2>
            
            {/* Feature Items */}
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 mt-1">
                  <Check className="w-5 h-5 text-green-400" />
                </div>
                <p className="text-gray-300 text-lg leading-relaxed">
                  Fine-tune LLMs using your proprietary data or Scale 
                  expert data to improve performance & reliability on your 
                  unique use cases, while reducing latency and token 
                  consumption.
                </p>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 mt-1">
                  <Check className="w-5 h-5 text-green-400" />
                </div>
                <p className="text-gray-300 text-lg leading-relaxed">
                  Choose from any leading closed or open-source 
                  foundation models, including OpenAI's GPT-4 Cohere's 
                  Command, and Meta's Llama 2.
                </p>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 mt-1">
                  <Check className="w-5 h-5 text-green-400" />
                </div>
                <p className="text-gray-300 text-lg leading-relaxed">
                  Leverage the Scale Data Engine to transform your data, 
                  and generate the highest quality training data for any use 
                  case.
                </p>
              </div>
            </div>
          </div>

          {/* Right Side - Interface Mockup */}
          <div className="relative">
            <div className="bg-gray-900 rounded-lg border border-gray-700 overflow-hidden shadow-2xl">
              {/* Browser Header */}
              <div className="flex items-center space-x-2 px-4 py-3 bg-gray-800 border-b border-gray-700">
                <div className="flex space-x-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>
              </div>

              {/* Interface Content */}
              <div className="flex h-[500px]">
                {/* Sidebar */}
                <div className="w-48 bg-gray-800 border-r border-gray-700 p-4">
                  {/* GP Header */}
                  <div className="flex items-center space-x-2 mb-6">
                    <div className="w-6 h-6 bg-blue-500 rounded flex items-center justify-center">
                      <span className="text-white text-xs font-bold">GP</span>
                    </div>
                    <span className="text-white font-semibold text-sm">New Fine Tune</span>
                  </div>

                  {/* Navigation Items */}
                  <div className="space-y-2">
                    <div className="flex items-center space-x-3 text-gray-300 hover:text-white cursor-pointer p-2 rounded">
                      <Home className="w-4 h-4" />
                      <span className="text-sm">Home</span>
                    </div>
                    
                    <div className="flex items-center space-x-3 text-gray-300 hover:text-white cursor-pointer p-2 rounded">
                      <Brain className="w-4 h-4" />
                      <span className="text-sm">Models</span>
                    </div>
                    
                    <div className="flex items-center space-x-3 text-gray-300 hover:text-white cursor-pointer p-2 rounded">
                      <Database className="w-4 h-4" />
                      <span className="text-sm">Datasets</span>
                    </div>
                    
                    <div className="flex items-center space-x-3 text-gray-300 hover:text-white cursor-pointer p-2 rounded">
                      <Settings className="w-4 h-4" />
                      <span className="text-sm">Deployments</span>
                    </div>
                    
                    <div className="flex items-center space-x-3 text-gray-300 hover:text-white cursor-pointer p-2 rounded">
                      <BarChart3 className="w-4 h-4" />
                      <span className="text-sm">Evaluation</span>
                    </div>
                    
                    <div className="flex items-center space-x-3 text-gray-300 hover:text-white cursor-pointer p-2 rounded">
                      <Play className="w-4 h-4" />
                      <span className="text-sm">Playground</span>
                    </div>
                    
                    <div className="flex items-center space-x-3 text-gray-300 hover:text-white cursor-pointer p-2 rounded">
                      <Users className="w-4 h-4" />
                      <span className="text-sm">Admin</span>
                    </div>
                  </div>
                </div>

                {/* Main Content Area */}
                <div className="flex-1 p-6 bg-gray-900">
                  <div className="flex space-x-8">
                    {/* Left Column - Model Type Selection */}
                    <div className="space-y-6 flex-1">
                      <div className="space-y-4">
                        <div className="flex items-center space-x-3 text-gray-300">
                          <Settings className="w-5 h-5" />
                          <span className="text-sm font-medium">Model Type</span>
                        </div>
                        
                        <div className="flex items-center space-x-3 text-gray-300">
                          <Brain className="w-5 h-5" />
                          <span className="text-sm font-medium">Base Model</span>
                        </div>
                        
                        <div className="flex items-center space-x-3 text-gray-300">
                          <Database className="w-5 h-5" />
                          <span className="text-sm font-medium">Use Info</span>
                        </div>
                        
                        <div className="flex items-center space-x-3 text-gray-300">
                          <Settings className="w-5 h-5" />
                          <span className="text-sm font-medium">Training Dataset</span>
                        </div>
                      </div>
                    </div>

                    {/* Right Column - Model Details */}
                    <div className="flex-1 space-y-6">
                      <div>
                        <h3 className="text-white text-lg font-semibold mb-4">Model Type</h3>
                        
                        <div className="space-y-4">
                          {/* Completion */}
                          <div className="bg-gray-800 rounded-lg p-4 border border-gray-600">
                            <h4 className="text-white font-medium mb-2">Completion</h4>
                            <p className="text-gray-400 text-sm">
                              A typical LLM providing responses on single turn requests.
                            </p>
                          </div>
                          
                          {/* Chat Completion */}
                          <div className="bg-gray-800 rounded-lg p-4 border border-gray-600">
                            <h4 className="text-white font-medium mb-2">Chat Completion</h4>
                            <p className="text-gray-400 text-sm">
                              An LLM built for multi-turn request interactions
                            </p>
                          </div>
                          
                          {/* Embedding */}
                          <div className="bg-gray-800 rounded-lg p-4 border border-gray-600">
                            <h4 className="text-white font-medium mb-2">Embedding</h4>
                            <p className="text-gray-400 text-sm">
                              A language model to re-rank chunks returned from a vector store
                            </p>
                          </div>
                          
                          {/* Reranking */}
                          <div className="bg-gray-800 rounded-lg p-4 border border-gray-600">
                            <h4 className="text-white font-medium mb-2">Reranking</h4>
                            <p className="text-gray-400 text-sm">
                              A typical LLM providing responses on single turn requests.
                            </p>
                          </div>
                        </div>
                      </div>
                      
                      {/* Bottom Buttons */}
                      <div className="flex justify-end space-x-3 pt-6">
                        <button className="px-4 py-2 bg-gray-700 text-white rounded hover:bg-gray-600 transition-colors">
                          Back
                        </button>
                        <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors">
                          Continue
                        </button>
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
  );
};

const BarChart3 = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
  </svg>
);

export default CustomModelBuilderSection;