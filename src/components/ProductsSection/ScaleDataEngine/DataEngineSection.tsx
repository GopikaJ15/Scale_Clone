import React, { useState } from 'react';

interface FeatureItem {
  id: string;
  title: string;
  description: string;
  isActive: boolean;
}

const DataEngineSection: React.FC = () => {
  const [activeFeature, setActiveFeature] = useState<string>('redteaming');

  const features: FeatureItem[] = [
    {
      id: 'generation',
      title: 'Generation',
      description: 'After initial pre-training, create complex prompt-response pairs from scratch.',
      isActive: activeFeature === 'generation'
    },
    {
      id: 'rlhf',
      title: 'RLHF',
      description: 'Apply human preferences to model outputs.',
      isActive: activeFeature === 'rlhf'
    },
    {
      id: 'redteaming',
      title: 'Red Teaming',
      description: 'Use prompt injection techniques to find vulnerabilities.',
      isActive: activeFeature === 'redteaming'
    },
    {
      id: 'evaluation',
      title: 'Evaluation',
      description: 'Evaluate your model against a set of complex and diverse prompts to find weak points.',
      isActive: activeFeature === 'evaluation'
    }
  ];

  return (
    <section className="bg-black text-white py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block bg-gray-800 rounded-full px-6 py-2 text-sm font-medium tracking-wider uppercase mb-8">
            What is the Data Engine
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-light leading-tight mb-8">
            The One-Stop-Shop For Building AI
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Data engine is the process of improving machine learning models with high quality, diverse and large datasets powered by experts. Unlock model performance with the Scale Data Engine.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Side - Features List */}
          <div className="space-y-8">
            <div className="mb-8">
              <h3 className="text-purple-400 text-sm font-medium tracking-wider uppercase mb-4">
                Generative AI Data Engine
              </h3>
            </div>

            <div className="space-y-6">
              {features.map((feature) => (
                <div
                  key={feature.id}
                  className={`cursor-pointer transition-all duration-300 ${
                    feature.isActive ? 'opacity-100' : 'opacity-60 hover:opacity-80'
                  }`}
                  onMouseEnter={() => setActiveFeature(feature.id)}
                >
                  <div className="flex items-start space-x-4">
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center mt-1 transition-colors duration-300 ${
                      feature.isActive 
                        ? 'border-green-400 bg-green-400' 
                        : 'border-gray-600'
                    }`}>
                      {feature.isActive && (
                        <svg className="w-3 h-3 text-black" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      )}
                    </div>
                    <div className="flex-1">
                      <h4 className="text-xl md:text-2xl font-light mb-2">
                        {feature.title}
                      </h4>
                      <p className="text-gray-400 leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side - Workflow Diagram */}
          <div className="flex justify-center">
            <div className="relative">
              {/* Workflow Container */}
              <div className="bg-gray-900 rounded-2xl p-8 max-w-2xl">
                {/* Workflow Steps */}
                <div className="relative">
                  {/* Pre-Training */}
                  <div className="text-center mb-8">
                    <div className="inline-block bg-gray-800 rounded-lg px-4 py-2 text-sm">
                      Pre-Training*
                    </div>
                  </div>

                  {/* Arrow Down */}
                  <div className="flex justify-center mb-6">
                    <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                  </div>

                  {/* Main Workflow Circle */}
                  <div className="relative flex items-center justify-center">
                    {/* Central Circle - Red Teaming (highlighted) */}
                    <div className={`absolute bg-gray-800 rounded-lg p-4 border-2 transition-all duration-300 ${
                      activeFeature === 'redteaming' ? 'border-purple-400 bg-purple-900/20' : 'border-gray-700'
                    }`}>
                      <div className="text-center">
                        <div className="text-sm font-medium text-purple-400 mb-1">Red Teaming</div>
                        <div className="text-xs text-gray-400">
                          Adversarial probing to<br />
                          identify risk and harms.
                        </div>
                      </div>
                    </div>

                    {/* SFT Box - Left */}
                    <div className={`absolute -left-32 bg-gray-800 rounded-lg p-3 border transition-all duration-300 ${
                      activeFeature === 'generation' ? 'border-purple-400' : 'border-gray-700'
                    }`}>
                      <div className="text-center">
                        <div className="text-sm font-medium mb-1">SFT</div>
                        <div className="text-xs text-gray-400">
                          Learn from demonstrated<br />
                          preferences to produce<br />
                          preferred responses.
                        </div>
                      </div>
                    </div>

                    {/* RLHF Box - Right */}
                    <div className={`absolute -right-32 bg-gray-800 rounded-lg p-3 border transition-all duration-300 ${
                      activeFeature === 'rlhf' ? 'border-purple-400' : 'border-gray-700'
                    }`}>
                      <div className="text-center">
                        <div className="text-sm font-medium mb-1">RLHF</div>
                        <div className="text-xs text-gray-400">
                          Reinforcement Learning from<br />
                          Human Feedback.
                        </div>
                      </div>
                    </div>

                    {/* Model Evaluation Box - Bottom */}
                    <div className={`absolute top-24 bg-gray-800 rounded-lg p-3 border transition-all duration-300 ${
                      activeFeature === 'evaluation' ? 'border-purple-400' : 'border-gray-700'
                    }`}>
                      <div className="text-center">
                        <div className="text-sm font-medium mb-1">Model</div>
                        <div className="text-sm font-medium mb-1">Evaluation</div>
                        <div className="text-xs text-gray-400">
                          Evaluate your model against<br />
                          thousands of diverse prompts<br />
                          to find weak points.
                        </div>
                      </div>
                    </div>

                    {/* Connecting Lines/Arrows */}
                    <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 400 300">
                      {/* Curved arrows connecting the boxes */}
                      <path
                        d="M 80 150 Q 150 100 220 150"
                        stroke="#6b7280"
                        strokeWidth="2"
                        fill="none"
                        markerEnd="url(#arrowhead)"
                      />
                      <path
                        d="M 220 150 Q 150 200 80 150"
                        stroke="#6b7280"
                        strokeWidth="2"
                        fill="none"
                        markerEnd="url(#arrowhead)"
                      />
                      <path
                        d="M 150 120 Q 150 180 150 220"
                        stroke="#6b7280"
                        strokeWidth="2"
                        fill="none"
                        markerEnd="url(#arrowhead)"
                      />
                      
                      <defs>
                        <marker id="arrowhead" markerWidth="10" markerHeight="7" 
                         refX="9" refY="3.5" orient="auto">
                          <polygon points="0 0, 10 3.5, 0 7" fill="#6b7280" />
                        </marker>
                      </defs>
                    </svg>
                  </div>

                  {/* Arrow Down to Deployment */}
                  <div className="flex justify-center mt-12 mb-6">
                    <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                  </div>

                  {/* Deployment */}
                  <div className="text-center">
                    <div className="inline-block bg-gray-800 rounded-lg px-4 py-2 text-sm">
                      Deployment*
                    </div>
                  </div>

                  {/* User Reported Issues */}
                  <div className="absolute -right-20 top-80 text-center">
                    <div className="text-xs text-gray-500 mb-2">User reported issues</div>
                    <svg className="w-4 h-4 text-gray-600 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
                    </svg>
                  </div>
                </div>

                {/* Footer Note */}
                <div className="text-center mt-8">
                  <p className="text-xs text-gray-500">
                    *Pre-Training, Post-Training, and Deployment are managed by customers.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DataEngineSection;