
import { ChevronRight, Home, Database, Bot, Zap, User, Settings } from 'lucide-react';

const AgenticSolutions = () => {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <div className="text-center py-16 px-4">
        <h1 className="text-5xl font-bold mb-6">Agentic Solutions</h1>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto">
          Transform your data and expertise into agentic solutions
          <br />
          that continuously improve with human interaction.
        </p>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 pb-16">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Public Sector Card */}
          <div className="bg-gray-900 rounded-2xl p-8 border border-gray-800">
            <div className="mb-6">
              <span className="text-sm text-gray-400 uppercase tracking-wider">PUBLIC SECTOR</span>
              <h2 className="text-3xl font-bold mt-2 mb-4">
                Agentic Solutions for Defence
                <br />
                and Intelligence
              </h2>
              <p className="text-gray-300 text-lg">
                Orchestrate agent workflows for decision advantage.
              </p>
            </div>

            {/* Chat Interface Mockup */}
            <div className="bg-gray-800 rounded-lg p-4 mb-4">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-sm text-gray-400">New Chat</span>
                <button className="text-gray-400 hover:text-white">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                  </svg>
                </button>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                    <User className="w-3 h-3" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-300">
                      Donovan, get any known foreign ship movements over the past 48 hours on the map, and flag any out-of-pattern activity.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center">
                    <Bot className="w-3 h-3" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-300">
                      Of course. Based on your data sources, the ship's movement has deviated from its normal pattern by 30km in its territory covered [x] and in its patrol arc [y].
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-gray-700">
                <div className="flex items-center gap-2">
                  <input 
                    type="text" 
                    placeholder="Enter a question"
                    className="flex-1 bg-transparent text-sm text-gray-300 placeholder-gray-500 outline-none"
                  />
                  <button className="text-gray-400 hover:text-white">
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Map Interface */}
            <div className="bg-gray-800 rounded-lg h-48 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-gray-800 to-gray-900">
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="text-xs text-gray-400">Map View</span>
                  <span className="text-xs text-gray-500">Satellite</span>
                </div>
                
                {/* Simulated map elements */}
                <div className="absolute inset-0 opacity-30">
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                  </div>
                  <div className="absolute top-1/3 right-1/3">
                    <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                  </div>
                  <div className="absolute bottom-1/3 left-1/4">
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  </div>
                </div>
                
                {/* Grid lines */}
                <div className="absolute inset-0 opacity-10">
                  <div className="grid grid-cols-8 grid-rows-6 h-full">
                    {Array.from({ length: 48 }).map((_, i) => (
                      <div key={i} className="border border-gray-600"></div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Enterprise Card */}
          <div className="bg-gray-900 rounded-2xl p-8 border border-gray-800">
            <div className="mb-6">
              <span className="text-sm text-gray-400 uppercase tracking-wider">ENTERPRISE</span>
              <h2 className="text-3xl font-bold mt-2 mb-4">
                Agentic Solutions for Enterprise
                <br />
                AI Transformation
              </h2>
              <p className="text-gray-300 text-lg">
                Deeply personalize products and automate knowledge work.
              </p>
            </div>

            {/* Dashboard Interface */}
            <div className="bg-gray-800 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center">
                  <span className="text-xs font-bold">GP</span>
                </div>
                <span className="text-sm font-semibold">Models</span>
                <div className="ml-auto">
                  <button className="text-xs bg-gray-700 px-2 py-1 rounded">
                    Customize New Model
                  </button>
                </div>
              </div>

              {/* Sidebar */}
              <div className="flex gap-6">
                <div className="w-48">
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-gray-400">
                      <Home className="w-4 h-4" />
                      <span>Home</span>
                    </div>
                    <div className="flex items-center gap-2 text-white">
                      <Database className="w-4 h-4" />
                      <span>Models</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-400">
                      <Database className="w-4 h-4" />
                      <span>Datasets</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-400">
                      <Zap className="w-4 h-4" />
                      <span>Deployments</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-400">
                      <Settings className="w-4 h-4" />
                      <span>Evaluation</span>
                    </div>
                  </div>
                </div>

                {/* Main Content */}
                <div className="flex-1">
                  <p className="text-xs text-gray-400 mb-4">
                    A list of all models that are available to use in active deployments. This includes models created by Scale as well as base models.
                  </p>

                  {/* Partner Models */}
                  <div className="mb-6">
                    <h3 className="text-sm font-semibold mb-3">Partner Models</h3>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="bg-gray-700 rounded p-3">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span className="text-sm font-medium">GPT-4</span>
                          <ChevronRight className="w-3 h-3 ml-auto" />
                        </div>
                        <p className="text-xs text-gray-400">
                          GPT-4 is a multimodal large language model created by OpenAI...
                        </p>
                      </div>
                      
                      <div className="bg-gray-700 rounded p-3">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span className="text-sm font-medium">GPT-3.5</span>
                          <ChevronRight className="w-3 h-3 ml-auto" />
                        </div>
                        <p className="text-xs text-gray-400">
                          A precursor to GPT-4, GPT-3.5 is celebrated for its exceptional...
                        </p>
                      </div>
                      
                      <div className="bg-gray-700 rounded p-3">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          <span className="text-sm font-medium">Cohere Command</span>
                          <ChevronRight className="w-3 h-3 ml-auto" />
                        </div>
                        <p className="text-xs text-gray-400">
                          Cohere's Command is a generative model that responds...
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Open Source Models */}
                  <div className="mb-6">
                    <h3 className="text-sm font-semibold mb-3">Open Source Models</h3>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="bg-gray-700 rounded p-3">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span className="text-sm font-medium">Llama 2</span>
                          <ChevronRight className="w-3 h-3 ml-auto" />
                        </div>
                        <p className="text-xs text-gray-400">
                          Llama 2 is a collection of pretrained and fine-tuned gener...
                        </p>
                      </div>
                      
                      <div className="bg-gray-700 rounded p-3">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span className="text-sm font-medium">Falcon-180B</span>
                          <ChevronRight className="w-3 h-3 ml-auto" />
                        </div>
                        <p className="text-xs text-gray-400">
                          Falcon-180B is a 180B parameter causal decoder-on...
                        </p>
                      </div>
                      
                      <div className="bg-gray-700 rounded p-3">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span className="text-sm font-medium">Mpt-7B</span>
                          <ChevronRight className="w-3 h-3 ml-auto" />
                        </div>
                        <p className="text-xs text-gray-400">
                          MPT-7B is a decoder-style transformer pretrained from scr...
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Customized Models */}
                  <div>
                    <h3 className="text-sm font-semibold mb-3">Customized Models</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-gray-700 rounded p-3">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          <span className="text-sm font-medium">Fine-Tuned Finance Kno...</span>
                        </div>
                      </div>
                      
                      <div className="bg-gray-700 rounded p-3">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          <span className="text-sm font-medium">Fine-Tuned Finance Cha...</span>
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
    </div>
  );
};

export default AgenticSolutions;