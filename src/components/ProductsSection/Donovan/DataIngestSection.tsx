import React, { useState } from 'react';
import { Check } from 'lucide-react';

interface TabProps {
  id: string;
  label: string;
  isActive: boolean;
  onClick: (id: string) => void;
}

const Tab: React.FC<TabProps> = ({ id, label, isActive, onClick }) => {
  return (
    <button
      onClick={() => onClick(id)}
      className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
        isActive
          ? 'bg-gray-700 text-white'
          : 'text-gray-400 hover:text-gray-300 hover:bg-gray-800'
      }`}
    >
      {label}
    </button>
  );
};

interface IntegrationCardProps {
  name: string;
  icon: string;
  color: string;
}

const IntegrationCard: React.FC<IntegrationCardProps> = ({ name, icon, color }) => {
  return (
    <div className="bg-gray-800 rounded-xl p-6 flex flex-col items-center justify-center text-center hover:bg-gray-700 transition-colors duration-300 cursor-pointer min-h-[120px]">
      <div className={`w-12 h-12 rounded-lg ${color} flex items-center justify-center mb-3`}>
        <span className="text-2xl">{icon}</span>
      </div>
      <h4 className="text-white text-sm font-medium">
        {name}
      </h4>
    </div>
  );
};

const DataIngestSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState('ingest-data');

  const tabs = [
    { id: 'ingest-data', label: 'Ingest Data' },
    { id: 'agentic-rag', label: 'Agentic RAG' },
    { id: 'agent-arsenal', label: 'Agent Arsenal' },
    { id: 'agent-interaction', label: 'Agent Interaction' },
    { id: 'report-generation', label: 'Report Generation' }
  ];

  const features = [
    "Access fresh intelligence with Donovan's prebuilt data connectors.",
    "Securely interact with your documents via local upload, cloud, or API.",
    "Leverage data connectors to external databases like GDELT."
  ];

  const integrations = [
    { name: 'AWS S3 Bucket', icon: '🪣', color: 'bg-orange-600' },
    { name: 'Azure Blob Storage', icon: '🔵', color: 'bg-blue-500' },
    { name: 'Google Drive', icon: '📁', color: 'bg-green-500' },
    { name: 'Confluence Wiki', icon: '🐦', color: 'bg-blue-400' },
    { name: 'Microsoft Sharepoint', icon: '$', color: 'bg-teal-500' }
  ];

  return (
    <div className="bg-black min-h-screen py-16 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Tab Navigation */}
        <div className="flex justify-center mb-16">
          <div className="bg-gray-900 rounded-full p-2 flex space-x-1">
            {tabs.map((tab) => (
              <Tab
                key={tab.id}
                id={tab.id}
                label={tab.label}
                isActive={activeTab === tab.id}
                onClick={setActiveTab}
              />
            ))}
          </div>
        </div>

        {/* Content Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Side - Features List */}
          <div className="space-y-8">
            {features.map((feature, index) => (
              <div key={index} className="flex items-start space-x-4">
                <div className="flex-shrink-0 mt-1">
                  <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center">
                    <Check className="w-3 h-3 text-white" />
                  </div>
                </div>
                <p className="text-gray-300 text-lg leading-relaxed">
                  {feature}
                </p>
              </div>
            ))}
          </div>

          {/* Right Side - Integration Cards */}
          <div className="bg-gray-900 rounded-2xl p-8">
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
              {integrations.map((integration, index) => (
                <IntegrationCard
                  key={index}
                  name={integration.name}
                  icon={integration.icon}
                  color={integration.color}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataIngestSection;