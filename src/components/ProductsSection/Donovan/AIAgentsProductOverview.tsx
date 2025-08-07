import React, { useState } from 'react';
import { Code, Search } from 'lucide-react';

const AIAgentsProductOverview: React.FC = () => {
  // eslint-disable-next-line no-empty-pattern
  const [] = useState(0);

  const agents = [
    { name: 'CODELT Agent', color: 'bg-blue-500', initial: 'C' },
    { name: 'J2 Agent', color: 'bg-purple-500', initial: 'J2' },
    { name: 'Artillery Coordinates Agent', color: 'bg-red-500', initial: 'A' },
    { name: 'Transport Chat', color: 'bg-gray-500', initial: 'T' },
    { name: 'Chinese Assistant Agent', color: 'bg-green-500', initial: 'C' },
    { name: 'Defense Economist', color: 'bg-yellow-500', initial: 'D' },
    { name: 'Classified Document Translator', color: 'bg-pink-500', initial: 'C' }
  ];

  return (
    <div className="bg-black text-white py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="text-sm font-medium text-gray-400 tracking-widest uppercase mb-4">
            PRODUCT OVERVIEW
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-8 leading-tight">
            Customize, Evaluate,<br />
            and Deploy AI Agents
          </h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Deploy mission-tailored AI agents from concept to combat in record time with Donovan. Put advanced AI capabilities in the hands of warfighters when and where they need it most.
          </p>
        </div>

        {/* Three Interface Mockups */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Panel - Code Interface */}
          <div className="bg-gray-900 rounded-2xl border border-gray-800 overflow-hidden">
            {/* Header */}
            <div className="bg-gray-800 px-4 py-3 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              </div>
              <div className="text-xs text-gray-400">Code Editor</div>
            </div>

            {/* Content */}
            <div className="p-4 space-y-4">
              <div className="flex items-center space-x-2 text-sm">
                <Code className="w-4 h-4 text-blue-400" />
                <span className="text-gray-300">Custom Agent</span>
                <span className="text-gray-500">•</span>
                <span className="text-gray-400">Function</span>
              </div>

              <div className="bg-gray-800 rounded-lg p-4 space-y-3">
                <div className="text-sm font-medium text-gray-300">Add a character code</div>
                
                <div className="space-y-2 text-sm">
                  <div className="text-gray-400">
                    Sue Tseng, a character code. Configure it however you like.
                  </div>
                  
                  <div className="bg-gray-700 rounded px-3 py-2">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                      <span className="text-gray-300">Response</span>
                    </div>
                  </div>
                </div>

                <div className="text-xs text-gray-500">Using 3.5 YOK instruct</div>
              </div>

              <div className="space-y-2">
                <div className="flex space-x-2">
                  <button className="px-3 py-1 bg-blue-600 text-white text-xs rounded">Generate</button>
                  <button className="px-3 py-1 bg-gray-700 text-gray-300 text-xs rounded">Test</button>
                </div>
                
                <div className="flex space-x-2">
                  <button className="px-3 py-1 bg-gray-700 text-gray-300 text-xs rounded">Evaluate</button>
                  <button className="px-3 py-1 bg-gray-700 text-gray-300 text-xs rounded">Deploy</button>
                </div>
              </div>

              {/* Code snippet visualization */}
              <div className="bg-gray-800 rounded p-3 font-mono text-xs space-y-1">
                <div className="text-purple-400">def <span className="text-blue-400">agent_function</span>():</div>
                <div className="text-gray-400 ml-4">// Agent logic here</div>
                <div className="text-green-400 ml-4">return response</div>
              </div>
            </div>
          </div>

          {/* Center Panel - Model Comparison */}
          <div className="bg-gray-900 rounded-2xl border border-gray-800 overflow-hidden">
            {/* Header */}
            <div className="bg-gray-800 px-4 py-3 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              </div>
              <div className="text-xs text-gray-400">Model Evaluation</div>
            </div>

            {/* Content */}
            <div className="p-4 space-y-4">
              <div className="text-center">
                <h3 className="text-lg font-semibold mb-2">Compare Models</h3>
              </div>

              {/* Model Selection */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-gray-800 rounded-lg p-3">
                  <div className="text-sm font-medium mb-2">Model A</div>
                  <div className="bg-blue-600 rounded px-2 py-1 text-xs">Scale OpenAI 7B Instruct</div>
                </div>
                <div className="bg-gray-800 rounded-lg p-3">
                  <div className="text-sm font-medium mb-2">Model B</div>
                  <div className="bg-gray-600 rounded px-2 py-1 text-xs">Select a model</div>
                </div>
              </div>

              <div className="bg-blue-600 text-white px-3 py-2 rounded text-sm text-center">
                Set as Primary
              </div>

              {/* Comparison Metrics */}
              <div className="space-y-3">
                <div className="text-sm font-medium">Compare Metrics - Compare Responses</div>
                
                <div className="bg-gray-800 rounded-lg p-3">
                  <div className="text-sm text-gray-300 mb-2">
                    Welcome to Model Comparison Chat. Select a pair of models above to get started. Select a pair of models above to get started.
                  </div>
                  <div className="text-xs text-gray-500">
                    Note: Not all models have a standard of actual contexts.
                  </div>
                </div>
              </div>

              {/* Performance bars */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span>Accuracy</span>
                  <span>87%</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div className="bg-blue-500 h-2 rounded-full" style={{width: '87%'}}></div>
                </div>
                
                <div className="flex items-center justify-between text-xs">
                  <span>Response Time</span>
                  <span>2.3s</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{width: '75%'}}></div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Panel - Agent Directory */}
          <div className="bg-gray-900 rounded-2xl border border-gray-800 overflow-hidden">
            {/* Header */}
            <div className="bg-gray-800 px-4 py-3 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              </div>
              <div className="text-xs text-gray-400">Agent Directory</div>
            </div>

            {/* Content */}
            <div className="p-4 space-y-4">
              <div className="flex items-center justify-between">
                <div className="text-sm font-medium">Service workspace</div>
                <button className="text-xs text-gray-400 hover:text-gray-200">▼</button>
              </div>

              <div className="space-y-2">
                <div className="text-sm text-gray-400">Explore</div>
                <div className="flex items-center space-x-2">
                  <Search className="w-4 h-4 text-gray-400" />
                  <input 
                    type="text" 
                    placeholder="Search for models and agents"
                    className="flex-1 bg-gray-800 text-white text-sm rounded px-3 py-2 outline-none"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <div className="text-sm font-medium">Specialized Agents</div>
                
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {agents.map((agent, index) => (
                    <div key={index} className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-800 cursor-pointer">
                      <div className={`w-8 h-8 ${agent.color} rounded-full flex items-center justify-center text-white text-xs font-bold`}>
                        {agent.initial}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-white truncate">{agent.name}</div>
                        <div className="text-xs text-gray-400">Specialized agent for defense operations</div>
                      </div>
                      <div className="text-xs text-gray-500">v1.0</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIAgentsProductOverview;