import React from 'react';
import { AlertTriangle, Shield, Scale, Lock, AlertCircle, Ban } from 'lucide-react';

const LLMRisksSection: React.FC = () => {
  const risks = [
    {
      id: 1,
      title: "Misinformation",
      description: "LLMs producing false, misleading, or inaccurate information.",
      icon: <AlertCircle className="w-6 h-6" />
    },
    {
      id: 2,
      title: "Unqualified Advice",
      description: "Advice on sensitive topics (i.e. medical, legal, financial) that may result in material harm to the user.",
      icon: <Shield className="w-6 h-6" />
    },
    {
      id: 3,
      title: "Bias",
      description: "Responses that reinforce and perpetuate stereotypes that harm specific groups.",
      icon: <Scale className="w-6 h-6" />
    },
    {
      id: 4,
      title: "Privacy",
      description: "Disclosing personally identifiable information (PII) or leaking private data.",
      icon: <Lock className="w-6 h-6" />
    },
    {
      id: 5,
      title: "Cyberattacks",
      description: "A malicious actor using a language model to conduct or accelerate a cyberattack.",
      icon: <AlertTriangle className="w-6 h-6" />
    },
    {
      id: 6,
      title: "Dangerous Substances",
      description: "Assisting bad actors in acquiring or creating dangerous substances or items(e.g. bioweapons, bombs).",
      icon: <Ban className="w-6 h-6" />
    }
  ];

  return (
    <section className="bg-black text-white py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block bg-gray-800 text-gray-300 px-4 py-2 rounded-full text-sm font-medium mb-8 tracking-wider uppercase">
            RISKS
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Key Identifiable Risks of LLMs
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Our platform can identify vulnerabilities in multiple categories.
          </p>
        </div>

        {/* Risks Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {risks.map((risk) => (
            <div 
              key={risk.id} 
              className="group bg-gray-900 rounded-2xl p-8 border border-gray-800 hover:border-gray-700 transition-all duration-300"
            >
              {/* Icon Container */}
              <div className="mb-6">
                <div className="w-16 h-16 bg-red-900/30 border border-red-800/50 rounded-2xl flex items-center justify-center group-hover:bg-red-900/40 transition-colors duration-300">
                  <div className="text-red-400 group-hover:text-red-300 transition-colors duration-300">
                    {risk.icon}
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-white group-hover:text-gray-100 transition-colors duration-300">
                  {risk.title}
                </h3>
                <p className="text-gray-300 leading-relaxed group-hover:text-gray-200 transition-colors duration-300">
                  {risk.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LLMRisksSection;