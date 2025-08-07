import React, { useState } from 'react';
import { ArrowRight, MessageSquare, Users, FileText, MessageCircle, Send } from 'lucide-react';

interface Assistant {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  color: string;
}

const ScaleDonovanSection: React.FC = () => {
  const [selectedAssistant, setSelectedAssistant] = useState('codelt');

  const assistants: Assistant[] = [
    {
      id: 'codelt',
      name: 'CODELT Agent',
      description: 'An Agent specialized by Joint Staff intelligence to perform operations research, planning and multiple tools (tabular data analysis and R&D to analyze...',
      icon: <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs font-bold">C</div>,
      color: 'blue'
    },
    {
      id: 'j2',
      name: 'J2 Agent',
      description: 'An Agent specialized by Joint Staff Intelligence',
      icon: <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center text-white text-xs font-bold">J2</div>,
      color: 'purple'
    },
    {
      id: 'summarization',
      name: 'Summarization',
      description: 'Synthesize text from a document or select datasets to summarize',
      icon: <FileText className="w-6 h-6 text-blue-400" />,
      color: 'blue'
    },
    {
      id: 'geospatial',
      name: 'Chat with Geofencing',
      description: 'For geospatial chat with documents',
      icon: <MessageCircle className="w-6 h-6 text-cyan-400" />,
      color: 'cyan'
    }
  ];

  const customers = [
    { name: 'U.S. ARMY', logo: '★' },
    { name: 'CDAO', logo: '🔷' },
    { name: 'U.S. AIR FORCE', logo: '🦅' },
    { name: 'DEFENSE INNOVATION UNIT', logo: '⚡' },
    { name: '4DV ANALYTICS', logo: '4DV' }
  ];

  return (
    <div className="bg-black text-white py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Logo and Title */}
            <div className="flex items-center space-x-4 mb-8">
              <div className="relative">
                {/* 3D Crystal Logo */}
                <div className="w-16 h-16 relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-400 via-purple-500 to-cyan-400 transform rotate-45 rounded-lg"></div>
                  <div className="absolute inset-1 bg-gradient-to-tl from-blue-600 via-purple-600 to-cyan-600 transform rotate-45 rounded-lg"></div>
                  <div className="absolute inset-2 bg-gradient-to-br from-blue-300 via-purple-400 to-cyan-300 transform rotate-45 rounded-lg"></div>
                </div>
              </div>
              <div>
                <div className="text-sm text-gray-400 font-medium">scale</div>
                <h1 className="text-5xl font-bold">Donovan</h1>
              </div>
            </div>
            
            <p className="text-2xl text-gray-300 leading-relaxed">
              Deploy specialized AI Agents for mission-critical workflows.
            </p>
            
            <button className="group flex items-center space-x-3 bg-white text-black px-6 py-3 rounded-lg font-medium hover:bg-gray-200 transition-colors duration-200">
              <span>Book a Demo</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
            </button>
          </div>

          {/* Right Demo Interface */}
          <div className="relative">
            <div className="bg-gray-900 rounded-2xl border border-gray-800 overflow-hidden">
              {/* Header */}
              <div className="bg-gray-800 px-4 py-3 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 bg-gradient-to-br from-blue-400 to-purple-500 rounded transform rotate-45"></div>
                </div>
              </div>

              {/* Sidebar */}
              <div className="flex">
                <div className="w-16 bg-gray-800 flex flex-col items-center py-4 space-y-4">
                  <MessageSquare className="w-6 h-6 text-blue-400" />
                  <Users className="w-6 h-6 text-gray-500" />
                  <FileText className="w-6 h-6 text-gray-500" />
                  <div className="w-6 h-6 bg-gray-600 rounded"></div>
                </div>

                <div className="flex-1">
                  {/* Chat Input */}
                  <div className="p-4 border-b border-gray-700">
                    <div className="flex items-center space-x-3 bg-gray-800 rounded-lg px-4 py-3">
                      <MessageSquare className="w-5 h-5 text-gray-400" />
                      <input 
                        type="text" 
                        placeholder="Message Donovan"
                        className="flex-1 bg-transparent text-white placeholder-gray-400 outline-none"
                        defaultValue=""
                      />
                      <Send className="w-5 h-5 text-blue-400" />
                    </div>
                    <div className="text-right mt-2">
                      <span className="text-xs text-gray-400">Defense Llama ⌄</span>
                    </div>
                  </div>

                  {/* Featured Assistants */}
                  <div className="p-4">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold">Featured Assistants</h3>
                      <button className="text-sm text-blue-400 hover:text-blue-300">Explore all</button>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      {assistants.map((assistant) => (
                        <div 
                          key={assistant.id}
                          className={`p-3 rounded-lg border cursor-pointer transition-all duration-200 hover:scale-105 ${
                            selectedAssistant === assistant.id 
                              ? 'border-blue-500 bg-blue-500/10' 
                              : 'border-gray-700 bg-gray-800 hover:border-gray-600'
                          }`}
                          onClick={() => setSelectedAssistant(assistant.id)}
                        >
                          <div className="flex items-start space-x-3">
                            {assistant.icon}
                            <div className="flex-1 min-w-0">
                              <h4 className="font-medium text-sm mb-1">{assistant.name}</h4>
                              <p className="text-xs text-gray-400 line-clamp-3">{assistant.description}</p>
                            </div>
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

        {/* Customer Section */}
        <div className="text-center space-y-8">
          <div className="flex items-center justify-center space-x-4">
            <span className="text-gray-400">Trusted by the world's most ambitious AI teams.</span>
            <button className="flex items-center space-x-2 text-white hover:text-gray-300 transition-colors">
              <span className="font-medium">Meet our customers</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Customer Logos */}
          <div className="flex items-center justify-center space-x-12 opacity-60">
            {customers.map((customer, index) => (
              <div key={index} className="flex items-center space-x-2">
                <span className="text-2xl">{customer.logo}</span>
                <span className="text-sm font-medium tracking-wider">{customer.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScaleDonovanSection;