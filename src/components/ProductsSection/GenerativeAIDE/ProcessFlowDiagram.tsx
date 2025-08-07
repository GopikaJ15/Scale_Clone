import React from 'react';

interface ProcessFlowDiagramProps {
  className?: string;
}

const ProcessFlowDiagram: React.FC<ProcessFlowDiagramProps> = ({ className = '' }) => {
  return (
    <section className={`bg-black text-white py-20 lg:py-32 ${className}`}>
      <div className="container mx-auto px-6 lg:px-8">
        <div className="relative max-w-7xl mx-auto">
          {/* Main container with border */}
          <div className="border border-gray-700 rounded-3xl p-12 lg:p-16 relative overflow-hidden">
            
            {/* Main Flow - Horizontal */}
            <div className="flex items-center justify-between mb-16">
              
              {/* Pre-Training */}
              <div className="flex flex-col items-center">
                <div className="bg-gray-900 border border-gray-600 rounded-lg p-6 w-48 h-24 flex items-center justify-center mb-4">
                  <h3 className="text-lg font-medium text-center">Pre-Training*</h3>
                </div>
                {/* Arrow right */}
                <div className="absolute left-48 top-32 w-16 h-0.5 bg-gray-500">
                  <div className="absolute right-0 top-[-4px] w-0 h-0 border-l-8 border-l-gray-500 border-t-4 border-t-transparent border-b-4 border-b-transparent"></div>
                </div>
              </div>

              {/* SFT */}
              <div className="flex flex-col items-center">
                <div className="bg-gray-900 border border-gray-600 rounded-lg p-6 w-64 h-32 mb-4">
                  <h3 className="text-lg font-medium mb-2">SFT</h3>
                  <p className="text-sm text-gray-400 mb-2">(Supervised fine-tuning)</p>
                  <p className="text-sm text-gray-300">Learn from demonstrated desired responses to prompts.</p>
                </div>
                {/* Arrow right */}
                <div className="absolute left-[500px] top-32 w-16 h-0.5 bg-gray-500">
                  <div className="absolute right-0 top-[-4px] w-0 h-0 border-l-8 border-l-gray-500 border-t-4 border-t-transparent border-b-4 border-b-transparent"></div>
                </div>
              </div>

              {/* RLHF */}
              <div className="flex flex-col items-center">
                <div className="bg-gray-900 border border-gray-600 rounded-lg p-6 w-64 h-40 mb-4">
                  <h3 className="text-lg font-medium mb-2">RLHF</h3>
                  <p className="text-sm text-gray-400 mb-3">(Reinforcement learning from human feedback)</p>
                  <p className="text-sm text-gray-300">Human preferences are applied to model outputs.</p>
                </div>
                {/* Arrow right */}
                <div className="absolute right-48 top-32 w-16 h-0.5 bg-gray-500">
                  <div className="absolute right-0 top-[-4px] w-0 h-0 border-l-8 border-l-gray-500 border-t-4 border-t-transparent border-b-4 border-b-transparent"></div>
                </div>
              </div>

              {/* Deployment */}
              <div className="flex flex-col items-center">
                <div className="bg-gray-900 border border-gray-600 rounded-lg p-6 w-48 h-24 flex items-center justify-center mb-4">
                  <h3 className="text-lg font-medium text-center">Deployment*</h3>
                </div>
              </div>
            </div>

            {/* Red Teaming - Top Center */}
            <div className="absolute top-8 left-1/2 transform -translate-x-1/2">
              <div className="bg-gray-900 border border-gray-600 rounded-lg p-6 w-56 h-24 mb-4">
                <h3 className="text-lg font-medium mb-2">Red Teaming</h3>
                <p className="text-sm text-gray-300">Adversarial probing to identify and fix limitations.</p>
              </div>
              
              {/* Curved arrows from Red Teaming to SFT and RLHF */}
              <svg className="absolute top-24 left-28 w-32 h-32" viewBox="0 0 128 128">
                <path
                  d="M 20 10 Q 10 40 40 50"
                  stroke="#6b7280"
                  strokeWidth="2"
                  fill="none"
                  markerEnd="url(#arrowhead)"
                />
                <defs>
                  <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                    <polygon points="0 0, 10 3.5, 0 7" fill="#6b7280" />
                  </marker>
                </defs>
              </svg>
              
              <svg className="absolute top-24 right-28 w-32 h-32" viewBox="0 0 128 128">
                <path
                  d="M 108 10 Q 118 40 88 50"
                  stroke="#6b7280"
                  strokeWidth="2"
                  fill="none"
                  markerEnd="url(#arrowhead2)"
                />
                <defs>
                  <marker id="arrowhead2" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                    <polygon points="0 0, 10 3.5, 0 7" fill="#6b7280" />
                  </marker>
                </defs>
              </svg>
            </div>

            {/* Model Evaluation - Bottom Center */}
            <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2">
              <div className="bg-gray-900 border border-gray-600 rounded-lg p-6 w-64 h-32 mb-4">
                <h3 className="text-lg font-medium mb-2">Model Evaluation</h3>
                <p className="text-sm text-gray-300">Evaluate your model against complex and diverse prompts to find weak points.</p>
              </div>
              
              {/* Curved arrows from Model Evaluation back to SFT and RLHF */}
              <svg className="absolute bottom-32 left-16 w-32 h-32 rotate-180" viewBox="0 0 128 128">
                <path
                  d="M 20 10 Q 10 40 40 50"
                  stroke="#6b7280"
                  strokeWidth="2"
                  fill="none"
                  markerEnd="url(#arrowhead3)"
                />
                <defs>
                  <marker id="arrowhead3" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                    <polygon points="0 0, 10 3.5, 0 7" fill="#6b7280" />
                  </marker>
                </defs>
              </svg>
              
              <svg className="absolute bottom-32 right-16 w-32 h-32 rotate-180" viewBox="0 0 128 128">
                <path
                  d="M 108 10 Q 118 40 88 50"
                  stroke="#6b7280"
                  strokeWidth="2"
                  fill="none"
                  markerEnd="url(#arrowhead4)"
                />
                <defs>
                  <marker id="arrowhead4" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                    <polygon points="0 0, 10 3.5, 0 7" fill="#6b7280" />
                  </marker>
                </defs>
              </svg>
            </div>

            {/* User reported issues - Right side */}
            <div className="absolute right-8 bottom-8">
              <p className="text-sm text-gray-400 mb-2">User reported issues</p>
              {/* Dotted line and arrow pointing back */}
              <svg className="w-64 h-16" viewBox="0 0 256 64">
                <path
                  d="M 256 32 L 20 32"
                  stroke="#6b7280"
                  strokeWidth="2"
                  strokeDasharray="5,5"
                  fill="none"
                  markerEnd="url(#arrowhead5)"
                />
                <defs>
                  <marker id="arrowhead5" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                    <polygon points="0 0, 10 3.5, 0 7" fill="#6b7280" />
                  </marker>
                </defs>
              </svg>
            </div>

            {/* Disclaimer at bottom */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
              <p className="text-sm text-gray-500 text-center">
                *Pre-Training, Post-Training, and Deployment are managed by customers
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessFlowDiagram;