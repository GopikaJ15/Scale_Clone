import React from 'react';
import { Check, Plus, MoreHorizontal } from 'lucide-react';

const AgentBuilderSection: React.FC = () => {
  return (
    <div className="bg-black text-white min-h-screen">
      {/* Header */}
      <div className="text-center py-16 px-4">
        <p className="text-gray-400 text-sm font-medium tracking-widest uppercase mb-8">
          PRODUCT OVERVIEW
        </p>
        <h1 className="text-5xl md:text-6xl font-bold mb-8 leading-tight">
          Build Smarter Agents Faster
        </h1>
        <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
          Scale GenAI Platform (SGP) enables AI teams to build, evaluate, and 
          control agentic solutions that reason over enterprise data, take action with 
          tools, and that can continuously improve with human-agent interactions.
        </p>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left Side - Agent Builder Info */}
          <div className="space-y-8">
            <h2 className="text-4xl font-bold mb-8">Agent Builder</h2>
            
            {/* Feature Items */}
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 mt-1">
                  <Check className="w-5 h-5 text-green-400" />
                </div>
                <p className="text-gray-300 text-lg leading-relaxed">
                  Modular framework to build, orchestrate, and control 
                  advanced AI agents that can reason over your enterprise 
                  data, use tools, automate workflows, and collaborate 
                  with your team.
                </p>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 mt-1">
                  <Check className="w-5 h-5 text-green-400" />
                </div>
                <p className="text-gray-300 text-lg leading-relaxed">
                  Provide agents with the enterprise context they need 
                  from your data sources, systems, other agents, and 
                  human employees.
                </p>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 mt-1">
                  <Check className="w-5 h-5 text-green-400" />
                </div>
                <p className="text-gray-300 text-lg leading-relaxed">
                  Monitor agent traces in real-time and capture data from 
                  human-agent and agent-system interactions and use 
                  that data to continuously improve agents.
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
              <div className="flex h-96">
                {/* Sidebar */}
                <div className="w-64 bg-gray-800 border-r border-gray-700 p-4">
                  {/* GP Header */}
                  <div className="flex items-center space-x-2 mb-6">
                    <div className="w-6 h-6 bg-blue-500 rounded"></div>
                    <span className="text-white font-semibold">GP</span>
                    <span className="ml-auto text-white bg-gray-700 px-2 py-1 rounded text-xs">Build</span>
                  </div>

                  {/* Navigation Items */}
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2 text-gray-300 hover:text-white cursor-pointer">
                      <div className="w-4 h-4 grid grid-cols-2 gap-0.5">
                        <div className="bg-gray-600 rounded-sm"></div>
                        <div className="bg-gray-600 rounded-sm"></div>
                        <div className="bg-gray-600 rounded-sm"></div>
                        <div className="bg-gray-600 rounded-sm"></div>
                      </div>
                      <span className="text-sm">Applications</span>
                    </div>
                    
                    <div className="flex items-center space-x-2 text-gray-300 hover:text-white cursor-pointer ml-6">
                      <span className="text-xs">Traces</span>
                    </div>
                    
                    <div className="flex items-center space-x-2 text-gray-300 hover:text-white cursor-pointer">
                      <div className="w-4 h-4 bg-gray-600 rounded"></div>
                      <span className="text-sm">Components</span>
                    </div>
                    
                    <div className="ml-6 space-y-1 text-xs text-gray-400">
                      <div>Models</div>
                      <div>Data Sources</div>
                      <div>Knowledge Bases</div>
                      <div>Tools</div>
                      <div>Evaluation Datasets</div>
                      <div>Rubrics</div>
                    </div>
                    
                    <div className="flex items-center space-x-2 text-gray-300 hover:text-white cursor-pointer">
                      <div className="w-4 h-4 bg-gray-600 rounded"></div>
                      <span className="text-sm">Annotations</span>
                    </div>
                  </div>
                </div>

                {/* Main Content Area */}
                <div className="flex-1 p-6 bg-gray-900">
                  <div className="space-y-4">
                    {/* Top Bar */}
                    <div className="flex justify-between items-center">
                      <div className="flex space-x-2 text-xs">
                        <span className="bg-gray-700 px-2 py-1 rounded">Draft - ver1</span>
                        <span className="text-gray-400">YAML</span>
                        <span className="text-gray-400">Origin</span>
                      </div>
                      <span className="text-xs text-gray-400">Publish Variant</span>
                    </div>

                    {/* Code/Config Area */}
                    <div className="bg-gray-800 rounded p-4 space-y-3">
                      <div className="flex justify-between">
                        <span className="text-blue-400 text-sm">gpt_code_interpreter</span>
                        <MoreHorizontal className="w-4 h-4 text-gray-400" />
                      </div>
                      
                      <div className="bg-gray-700 rounded p-3">
                        <div className="text-gray-300 text-sm">Instructions</div>
                      </div>
                      
                      <div className="bg-gray-700 rounded p-3">
                        <div className="text-gray-300 text-sm">Context</div>
                      </div>
                      
                      <div className="bg-gray-700 rounded p-3">
                        <div className="text-gray-300 text-sm">prompt</div>
                      </div>
                      
                      <div className="bg-gray-700 rounded p-3">
                        <div className="text-gray-300 text-sm">logs</div>
                      </div>
                    </div>

                    {/* Bottom Controls */}
                    <div className="flex justify-center pt-4">
                      <Plus className="w-8 h-8 text-gray-400 hover:text-white cursor-pointer" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Status Bar */}
              <div className="bg-gray-800 border-t border-gray-700 px-4 py-2 flex justify-between items-center text-xs text-gray-400">
                <div className="flex items-center space-x-4">
                  <span>Run</span>
                  <span>Template</span>
                  <span>Assistant</span>
                  <span>Add New Node</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AgentBuilderSection;