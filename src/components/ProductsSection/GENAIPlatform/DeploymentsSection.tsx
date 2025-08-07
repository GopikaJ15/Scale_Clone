import React from 'react';
import { Check, Home, Brain, Database, Settings, Play, Users, ExternalLink } from 'lucide-react';

const DeploymentsSection: React.FC = () => {
  const deployments = [
    { id: "793210578012", modelName: "biology_MT", version: "V1", size: "7B", created: "Sep 8, 2023", endpoint: "...ai", status: "active" },
    { id: "793210578013", modelName: "biology_MT", version: "V2", size: "7B", created: "Sep 8, 2023", endpoint: "...ai", status: "active" },
    { id: "793210578014", modelName: "biology_MT", version: "V3", size: "7B", created: "Sep 8, 2023", endpoint: "...ai", status: "active" },
    { id: "793210578015", modelName: "biology_MT", version: "V1", size: "13B", created: "Sep 8, 2023", endpoint: "...ai", status: "active" },
    { id: "793210578016", modelName: "biology_MT", version: "V2", size: "13B", created: "Sep 8, 2023", endpoint: "...ai", status: "active" },
    { id: "793210578017", modelName: "math_MT", version: "V3", size: "13B", created: "Sep 8, 2023", endpoint: "...ai", status: "active" },
    { id: "793210578018", modelName: "math_MT", version: "V1", size: "13B", created: "Sep 8, 2023", endpoint: "...ai", status: "active" },
    { id: "793210578019", modelName: "math_MT", version: "V1", size: "70B", created: "Sep 8, 2023", endpoint: "...ai", status: "active" },
    { id: "793210578020", modelName: "math_MT", version: "V2", size: "70B", created: "Sep 8, 2023", endpoint: "...ai", status: "active" },
  ];

  return (
    <div className="bg-black text-white min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Interface Mockup */}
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
                    
                    <div className="flex items-center space-x-3 text-white bg-gray-700 cursor-pointer p-2 rounded">
                      <Settings className="w-4 h-4" />
                      <span className="text-sm">Deployments</span>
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
                <div className="flex-1 bg-gray-900">
                  {/* Header */}
                  <div className="flex justify-between items-center p-6 border-b border-gray-700">
                    <div className="flex space-x-6">
                      <h2 className="text-white text-xl font-semibold">Deployments</h2>
                      <div className="flex space-x-4">
                        <span className="text-white bg-gray-700 px-3 py-1 rounded text-sm cursor-pointer">Dashboard</span>
                        <span className="text-gray-400 hover:text-white px-3 py-1 rounded text-sm cursor-pointer">Endpoint</span>
                      </div>
                    </div>
                    <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm">
                      New Deployment
                    </button>
                  </div>

                  {/* Table */}
                  <div className="p-6">
                    <div className="overflow-hidden">
                      {/* Table Header */}
                      <div className="grid grid-cols-6 gap-4 text-gray-400 text-xs font-medium mb-4 px-2">
                        <div>ID</div>
                        <div>Model Name</div>
                        <div>Version</div>
                        <div>Size</div>
                        <div>Created</div>
                        <div>Endpoint URL</div>
                      </div>

                      {/* Table Rows */}
                      <div className="space-y-2">
                        {deployments.map((deployment) => (
                          <div key={deployment.id} className="grid grid-cols-6 gap-4 text-white text-xs py-2 px-2 hover:bg-gray-800 rounded cursor-pointer">
                            <div className="text-gray-300">{deployment.id}</div>
                            <div>{deployment.modelName}</div>
                            <div>{deployment.version}</div>
                            <div>{deployment.size}</div>
                            <div className="text-gray-300">{deployment.created}</div>
                            <div className="flex items-center space-x-1">
                              <span className="text-gray-300">{deployment.endpoint}</span>
                              <ExternalLink className="w-3 h-3 text-gray-400" />
                            </div>
                          </div>
                        ))}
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
              Deployments
            </h2>
            
            {/* Feature Items */}
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 mt-1">
                  <Check className="w-5 h-5 text-green-400" />
                </div>
                <p className="text-gray-300 text-lg leading-relaxed">
                  Deploy, manage, and monitor your custom models with 
                  enterprise-grade safety and security built-in.
                </p>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 mt-1">
                  <Check className="w-5 h-5 text-green-400" />
                </div>
                <p className="text-gray-300 text-lg leading-relaxed">
                  Easily create new deployments with the required 
                  compute resources, adjust settings, and toggle 
                  deployment status.
                </p>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 mt-1">
                  <Check className="w-5 h-5 text-green-400" />
                </div>
                <p className="text-gray-300 text-lg leading-relaxed">
                  Monitor token consumption and API calls with 
                  convenient dashboards for all deployments or individual 
                  model instances.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeploymentsSection;