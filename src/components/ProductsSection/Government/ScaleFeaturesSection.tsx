import React from 'react';
import { Check, Brain, Users, Zap } from 'lucide-react';

interface FeatureItem {
  title: string;
  description: string;
  icon: React.ReactNode;
}

const ScaleFeaturesSection: React.FC = () => {
  const features: FeatureItem[] = [
    {
      title: "Advanced AI Software",
      description: "A unified platform for end-to-end ML Ops. Process and calibrate data, conduct benchmark testing and error-analysis, uncover edge-cases, and audit data annotations.",
      icon: <Check className="w-5 h-5 text-green-400" />
    },
    {
      title: "State-of-the-Art Machine Learning",
      description: "Leverage machine learning strategies to accelerate and strategically approach data annotation. Curate diverse multimodal datasets, predict errors, and conduct uncertainty sampling.",
      icon: <Check className="w-5 h-5 text-green-400" />
    },
    {
      title: "Human-in-the-Loop Expertise",
      description: "Leverage subject matter experts with decades of experience and clearance for quality assurance, red-teaming, and continuous iteration of annotation strategies.",
      icon: <Check className="w-5 h-5 text-green-400" />
    }
  ];

  return (
    <div className="bg-black text-white min-h-screen flex items-center justify-center p-8">
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left side - Features list */}
        <div className="space-y-12">
          {features.map((feature, index) => (
            <div key={index} className="group">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 mt-1">
                  {feature.icon}
                </div>
                <div className="space-y-3">
                  <h3 className="text-2xl font-semibold text-white group-hover:text-gray-200 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-gray-400 text-lg leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
              {index < features.length - 1 && (
                <div className="h-px bg-gray-800 mt-8"></div>
              )}
            </div>
          ))}
        </div>

        {/* Right side - Circular diagram */}
        <div className="relative flex items-center justify-center">
          <div className="relative w-96 h-96">
            {/* Central connecting lines */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 400">
              {/* Arrows connecting the circles */}
              <defs>
                <marker id="arrowhead" markerWidth="10" markerHeight="7" 
                        refX="0" refY="3.5" orient="auto">
                  <polygon points="0 0, 10 3.5, 0 7" fill="#6b7280" />
                </marker>
              </defs>
              
              {/* Top to Right arrow */}
              <path d="M 280 120 Q 320 160 280 200" stroke="#6b7280" strokeWidth="2" 
                    fill="none" markerEnd="url(#arrowhead)" />
              
              {/* Right to Bottom arrow */}
              <path d="M 260 220 Q 220 260 180 220" stroke="#6b7280" strokeWidth="2" 
                    fill="none" markerEnd="url(#arrowhead)" />
              
              {/* Bottom to Top arrow */}
              <path d="M 160 200 Q 120 160 160 120" stroke="#6b7280" strokeWidth="2" 
                    fill="none" markerEnd="url(#arrowhead)" />
            </svg>

            {/* Advanced AI Software - Top */}
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-4">
              <div className="bg-gray-900 border border-gray-700 rounded-xl p-6 w-48 text-center">
                <div className="text-sm font-medium text-white mb-2">Advanced</div>
                <div className="text-sm font-medium text-white mb-3">AI Software</div>
                <div className="flex justify-center">
                  <div className="w-12 h-12 bg-gray-800 rounded-lg flex items-center justify-center">
                    <Brain className="w-6 h-6 text-gray-400" />
                  </div>
                </div>
              </div>
            </div>

            {/* State-of-the-Art Machine Learning - Right */}
            <div className="absolute right-0 top-1/2 transform translate-x-4 -translate-y-1/2">
              <div className="bg-gray-900 border border-gray-700 rounded-xl p-6 w-48 text-center">
                <div className="text-sm font-medium text-white mb-2">State-of-the-Art</div>
                <div className="text-sm font-medium text-white mb-3">Machine Learning</div>
                <div className="flex justify-center">
                  <div className="w-12 h-12 bg-gray-800 rounded-lg flex items-center justify-center">
                    <Zap className="w-6 h-6 text-gray-400" />
                  </div>
                </div>
              </div>
            </div>

            {/* Human-in-the-Loop Expertise - Bottom Left */}
            <div className="absolute bottom-0 left-0 transform -translate-x-4 translate-y-4">
              <div className="bg-gray-900 border border-gray-700 rounded-xl p-6 w-48 text-center">
                <div className="text-sm font-medium text-white mb-2">Human-in-the-Loop</div>
                <div className="text-sm font-medium text-white mb-3">Expertise</div>
                <div className="flex justify-center">
                  <div className="w-12 h-12 bg-gray-800 rounded-lg flex items-center justify-center">
                    <Users className="w-6 h-6 text-gray-400" />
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

export default ScaleFeaturesSection;