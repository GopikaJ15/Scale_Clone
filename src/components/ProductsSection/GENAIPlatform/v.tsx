import React from 'react';
import { ArrowRight, Hash, Search, Wrench, Edit, Eye, Layers, Users, Plus } from 'lucide-react';

const ScaleLogo: React.FC = () => {
  return (
    <div className="flex items-center space-x-4 mb-8">
      <div className="w-16 h-16 bg-gradient-to-br from-blue-500 via-purple-500 to-teal-400 rounded-xl flex items-center justify-center">
        <div className="w-8 h-8 flex flex-col justify-between">
          <div className="h-1 bg-white rounded-full"></div>
          <div className="h-1 bg-white rounded-full w-3/4"></div>
          <div className="h-1 bg-white rounded-full w-1/2"></div>
        </div>
      </div>
      <div>
        <div className="text-gray-400 text-lg font-light">scale</div>
        <div className="text-white text-3xl font-bold">GenAI Platform</div>
      </div>
    </div>
  );
};

const PlatformInterface: React.FC = () => {
  return (
    <div className="bg-gray-900 rounded-2xl overflow-hidden shadow-2xl">
      {/* Browser Header */}
      <div className="bg-gray-800 px-4 py-3 flex items-center space-x-2">
        <div className="flex space-x-2">
          <div className="w-3 h-3 bg-red-500 rounded-full"></div>
          <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
        </div>
      </div>

      {/* Interface Content */}
      <div className="flex">
        {/* Sidebar */}
        <div className="w-64 bg-gray-800 p-4">
          {/* Header */}
          <div className="flex items-center space-x-2 mb-6">
            <div className="w-6 h-6 bg-teal-500 rounded flex items-center justify-center">
              <span className="text-white text-xs font-bold">GP</span>
            </div>
            <span className="text-white font-medium">Build</span>
          </div>

          {/* Navigation */}
          <div className="space-y-4">
            <div>
              <div className="flex items-center space-x-2 text-gray-300 mb-2">
                <Hash className="w-4 h-4" />
                <span className="text-sm">Applications</span>
              </div>
            </div>
            
            <div>
              <div className="flex items-center space-x-2 text-gray-300 mb-2">
                <Search className="w-4 h-4" />
                <span className="text-sm">Traces</span>
              </div>
            </div>

            <div>
              <div className="flex items-center space-x-2 text-gray-300 mb-2">
                <Wrench className="w-4 h-4" />
                <span className="text-sm">Components</span>
              </div>
              <div className="ml-6 space-y-1 text-xs text-gray-400">
                <div>Models</div>
                <div>Data Sources</div>
                <div>Knowledge Bases</div>
                <div>Training Datasets</div>
                <div>Evaluation Datasets</div>
                <div>Rubrics</div>
              </div>
            </div>

            <div>
              <div className="flex items-center space-x-2 text-gray-300">
                <Edit className="w-4 h-4" />
                <span className="text-sm">Annotations</span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 bg-gray-900 p-6">
          {/* Top Bar */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <span className="text-white">Draft - ver1</span>
              <div className="flex space-x-2">
                <span className="text-gray-400 text-sm">YAML</span>
                <span className="text-gray-400 text-sm">Graph</span>
              </div>
            </div>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm">
              Publish Variant
            </button>
          </div>

          {/* Flow Builder */}
          <div className="space-y-4">
            <div className="bg-gray-800 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-white text-sm">Tree~</span>
              </div>
              <div className="bg-gray-700 rounded p-2">
                <span className="text-gray-300 text-xs">gpt_chat_message</span>
              </div>
            </div>

            <div className="bg-gray-800 rounded-lg p-4">
              <div className="bg-gray-700 rounded p-2">
                <span className="text-gray-300 text-xs">retrieve</span>
              </div>
            </div>

            <div className="bg-gray-800 rounded-lg p-4">
              <div className="bg-gray-700 rounded p-2">
                <span className="text-gray-300 text-xs">prompt</span>
              </div>
            </div>

            <div className="bg-gray-800 rounded-lg p-4">
              <div className="bg-gray-700 rounded p-2">
                <span className="text-gray-300 text-xs">llm</span>
              </div>
            </div>
          </div>

          {/* Connection Lines */}
          <div className="flex flex-col items-center my-4">
            <div className="w-px h-8 bg-gray-600"></div>
            <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
            <div className="w-px h-8 bg-gray-600"></div>
          </div>

          {/* Bottom Controls */}
          <div className="flex items-center justify-center space-x-4 text-sm text-gray-400">
            <div className="flex items-center space-x-1">
              <Eye className="w-4 h-4" />
              <span>Tree</span>
            </div>
            <div className="flex items-center space-x-1">
              <Layers className="w-4 h-4" />
              <span>Templates</span>
            </div>
            <div className="flex items-center space-x-1">
              <Users className="w-4 h-4" />
              <span>Assistant</span>
            </div>
            <div className="flex items-center space-x-1">
              <Plus className="w-4 h-4" />
              <span>Add New Node</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const GenAIPlatformSection: React.FC = () => {
  const customerLogos = [
    { name: 'Cisco', logo: 'CISCO' },
    { name: 'Time', logo: 'TIME' },
    { name: 'Piper', logo: 'DLA PIPER' },
    { name: 'Global Atlantic', logo: 'Global Atlantic FINANCIAL GROUP' },
    { name: 'Howard Hughes', logo: 'Howard Hughes' },
    { name: 'Cengage', logo: 'Cengage' }
  ];

  return (
    <div className="bg-black min-h-screen py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Side - Content */}
          <div>
            <ScaleLogo />
            
            <p className="text-gray-300 text-xl leading-relaxed mb-8 max-w-lg">
              Build, evaluate, and control advanced AI agents and applications that can continuously improve.
            </p>

            <button className="bg-white text-black px-6 py-3 rounded-full font-medium hover:bg-gray-100 transition-colors duration-300 flex items-center space-x-2">
              <span>Book a demo</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Right Side - Platform Interface */}
          <div>
            <PlatformInterface />
          </div>
        </div>

        {/* Customer Section */}
        <div className="mt-24 text-center">
          <div className="flex items-center justify-center space-x-2 mb-12">
            <span className="text-gray-400 text-lg">
              Trusted by the world's most ambitious AI teams.
            </span>
            <button className="text-white hover:text-gray-300 transition-colors duration-300 flex items-center space-x-1">
              <span>Meet our customers</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Customer Logos */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
            {customerLogos.map((customer, index) => (
              <div
                key={index}
                className="flex items-center justify-center h-12 text-gray-400 font-medium"
              >
                {customer.logo}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GenAIPlatformSection;