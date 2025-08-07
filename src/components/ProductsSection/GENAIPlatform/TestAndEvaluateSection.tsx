import React from 'react';
import { Check, Home, BarChart3, Database, Settings, Play } from 'lucide-react';

const TestAndEvaluateSection: React.FC = () => {
  return (
    <div className="bg-black text-white min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Dashboard Interface */}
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
                <div className="w-56 bg-gray-800 border-r border-gray-700 p-4">
                  {/* GP Header */}
                  <div className="flex items-center space-x-2 mb-6">
                    <div className="w-6 h-6 bg-blue-500 rounded flex items-center justify-center">
                      <span className="text-white text-xs font-bold">GP</span>
                    </div>
                    <span className="text-white font-semibold text-sm">RAG Optimization April 2024</span>
                  </div>

                  {/* Navigation Items */}
                  <div className="space-y-2">
                    <div className="flex items-center space-x-3 text-gray-300 hover:text-white cursor-pointer p-2 rounded">
                      <Home className="w-4 h-4" />
                      <span className="text-sm">Home</span>
                    </div>
                    
                    <div className="flex items-center space-x-3 text-gray-300 hover:text-white cursor-pointer p-2 rounded">
                      <BarChart3 className="w-4 h-4" />
                      <span className="text-sm">Models</span>
                    </div>
                    
                    <div className="flex items-center space-x-3 text-gray-300 hover:text-white cursor-pointer p-2 rounded">
                      <Database className="w-4 h-4" />
                      <span className="text-sm">Datasets</span>
                    </div>
                    
                    <div className="flex items-center space-x-3 text-white bg-gray-700 cursor-pointer p-2 rounded">
                      <Settings className="w-4 h-4" />
                      <span className="text-sm">Deployments</span>
                    </div>
                    
                    <div className="ml-6 space-y-1 text-xs text-gray-400">
                      <div className="py-1">Evaluation</div>
                      <div className="py-1 text-white bg-gray-600 px-2 rounded">Runs</div>
                      <div className="py-1">Datasets</div>
                      <div className="py-1">Evaluation</div>
                      <div className="py-1">Templates</div>
                    </div>
                    
                    <div className="flex items-center space-x-3 text-gray-300 hover:text-white cursor-pointer p-2 rounded">
                      <Play className="w-4 h-4" />
                      <span className="text-sm">Playground</span>
                    </div>
                    
                    <div className="flex items-center space-x-3 text-gray-300 hover:text-white cursor-pointer p-2 rounded">
                      <Settings className="w-4 h-4" />
                      <span className="text-sm">Admin</span>
                    </div>
                  </div>
                </div>

                {/* Main Dashboard Area */}
                <div className="flex-1 p-6 bg-gray-900">
                  {/* Dashboard Grid */}
                  <div className="grid grid-cols-2 gap-4 h-full">
                    {/* Accuracy Chart */}
                    <div className="bg-gray-800 rounded-lg p-4">
                      <div className="flex justify-between items-center mb-4">
                        <h3 className="text-white text-sm font-medium">Accuracy</h3>
                        <div className="w-4 h-4 rounded-full bg-gray-600"></div>
                      </div>
                      <div className="h-32 relative">
                        {/* Chart visualization */}
                        <div className="absolute bottom-0 left-0 right-0 flex items-end space-x-1 h-full">
                          <div className="bg-blue-500 w-4 h-6"></div>
                          <div className="bg-blue-600 w-4 h-12"></div>
                          <div className="bg-purple-500 w-4 h-16"></div>
                          <div className="bg-gray-500 w-4 h-8"></div>
                          <div className="bg-gray-600 w-4 h-4"></div>
                        </div>
                      </div>
                      <div className="mt-4 space-y-2 text-xs">
                        <div className="flex justify-between">
                          <span className="text-gray-400">Response</span>
                          <span className="text-white">Total</span>
                          <span className="text-gray-400">%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-white">Yes</span>
                          <span className="text-white">5.5</span>
                          <span className="text-white">61%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-white">No</span>
                          <span className="text-white">2.5</span>
                          <span className="text-white">28%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-white">Unable to answer</span>
                          <span className="text-white">1</span>
                          <span className="text-white">11%</span>
                        </div>
                      </div>
                    </div>

                    {/* Context Precision Chart */}
                    <div className="bg-gray-800 rounded-lg p-4">
                      <div className="flex justify-between items-center mb-4">
                        <h3 className="text-white text-sm font-medium">Context Precision</h3>
                        <div className="w-4 h-4 rounded-full bg-gray-600"></div>
                      </div>
                      <div className="h-32 relative">
                        {/* Chart visualization */}
                        <div className="absolute bottom-0 left-0 right-0 flex items-end space-x-1 h-full">
                          <div className="bg-blue-500 w-4 h-8"></div>
                          <div className="bg-blue-600 w-4 h-14"></div>
                          <div className="bg-purple-500 w-4 h-18"></div>
                          <div className="bg-gray-500 w-4 h-10"></div>
                          <div className="bg-gray-600 w-4 h-6"></div>
                        </div>
                      </div>
                      <div className="mt-4 space-y-2 text-xs">
                        <div className="flex justify-between">
                          <span className="text-gray-400">Response</span>
                          <span className="text-white">Total</span>
                          <span className="text-gray-400">%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-white">Yes</span>
                          <span className="text-white">5.5</span>
                          <span className="text-white">61%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-white">No</span>
                          <span className="text-white">2.5</span>
                          <span className="text-white">28%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-white">Unable to answer</span>
                          <span className="text-white">1</span>
                          <span className="text-white">11%</span>
                        </div>
                      </div>
                    </div>

                    {/* Completeness Chart */}
                    <div className="bg-gray-800 rounded-lg p-4">
                      <div className="flex justify-between items-center mb-4">
                        <h3 className="text-white text-sm font-medium">Completeness</h3>
                        <div className="w-4 h-4 rounded-full bg-gray-600"></div>
                      </div>
                      <div className="h-32 relative">
                        {/* Chart visualization */}
                        <div className="absolute bottom-0 left-0 right-0 flex items-end space-x-1 h-full">
                          <div className="bg-blue-500 w-4 h-4"></div>
                          <div className="bg-blue-600 w-4 h-8"></div>
                          <div className="bg-purple-500 w-4 h-12"></div>
                          <div className="bg-gray-500 w-4 h-16"></div>
                          <div className="bg-gray-600 w-4 h-6"></div>
                        </div>
                      </div>
                      <div className="mt-4 space-y-2 text-xs">
                        <div className="flex justify-between">
                          <span className="text-gray-400">Response</span>
                          <span className="text-white">Total</span>
                          <span className="text-gray-400">%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-white">Yes</span>
                          <span className="text-white">5.5</span>
                          <span className="text-white">81%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-white">No</span>
                          <span className="text-white">1.3</span>
                          <span className="text-white">19%</span>
                        </div>
                      </div>
                    </div>

                    {/* Context Recall Chart */}
                    <div className="bg-gray-800 rounded-lg p-4">
                      <div className="flex justify-between items-center mb-4">
                        <h3 className="text-white text-sm font-medium">Context Recall</h3>
                        <div className="w-4 h-4 rounded-full bg-gray-600"></div>
                      </div>
                      <div className="h-32 relative">
                        {/* Chart visualization */}
                        <div className="absolute bottom-0 left-0 right-0 flex items-end space-x-1 h-full">
                          <div className="bg-blue-500 w-4 h-6"></div>
                          <div className="bg-blue-600 w-4 h-10"></div>
                          <div className="bg-purple-500 w-4 h-14"></div>
                          <div className="bg-gray-500 w-4 h-18"></div>
                          <div className="bg-gray-600 w-4 h-8"></div>
                        </div>
                      </div>
                      <div className="mt-4 space-y-2 text-xs">
                        <div className="flex justify-between">
                          <span className="text-gray-400">Response</span>
                          <span className="text-white">Total</span>
                          <span className="text-gray-400">%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-white">Yes</span>
                          <span className="text-white">5.5</span>
                          <span className="text-white">81%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-white">No</span>
                          <span className="text-white">1.3</span>
                          <span className="text-white">19%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold leading-tight">
              Test and Evaluate<br />
              Generative AI Applications
            </h2>
            
            {/* Feature Items */}
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 mt-1">
                  <Check className="w-5 h-5 text-green-400" />
                </div>
                <p className="text-gray-300 text-lg leading-relaxed">
                  Optimize the performance of your applications by testing 
                  different data, prompts, RAG pipelines, models, and fine-tuning strategies.
                </p>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 mt-1">
                  <Check className="w-5 h-5 text-green-400" />
                </div>
                <p className="text-gray-300 text-lg leading-relaxed">
                  Compare and evaluate base models and customized 
                  completion, embedding, and reranking models to 
                  determine the best model mix for your use case.
                </p>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 mt-1">
                  <Check className="w-5 h-5 text-green-400" />
                </div>
                <p className="text-gray-300 text-lg leading-relaxed">
                  Perform automated and human-in-the-loop 
                  benchmarking of the performance, reliability, and safety 
                  of your customized models or entire Generative AI 
                  applications.
                </p>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 mt-1">
                  <Check className="w-5 h-5 text-green-400" />
                </div>
                <p className="text-gray-300 text-lg leading-relaxed">
                  Create and manage test cases, define evaluation 
                  metrics, perform evaluations with subject matter experts, 
                  and analyze evaluation results.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestAndEvaluateSection;