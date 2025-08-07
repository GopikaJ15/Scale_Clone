import React from 'react';
import { 
  Sparkles, 
  TrendingUp, 
  Zap, 
  ArrowUpDown, 
  Search, 
  Users 
} from 'lucide-react';

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description }) => {
  return (
    <div className="flex flex-col items-start space-y-4">
      <div className="bg-gray-800 rounded-xl p-3">
        {icon}
      </div>
      <h3 className="text-white text-2xl font-semibold">
        {title}
      </h3>
      <p className="text-gray-300 text-base leading-relaxed">
        {description}
      </p>
    </div>
  );
};

const WhyScaleSection: React.FC = () => {
  const features = [
    {
      icon: <Sparkles className="w-6 h-6 text-gray-300" />,
      title: "AI Expertise",
      description: "Scale works with the leading commercial foundation model providers and bring lessons learned to our public sector engagements."
    },
    {
      icon: <TrendingUp className="w-6 h-6 text-gray-300" />,
      title: "Model Performance",
      description: "One of Scale's core competencies is model fine-tuning. Scale can customize model specific to your use-case or leverage pre-existing models like Defense Llama."
    },
    {
      icon: <Zap className="w-6 h-6 text-gray-300" />,
      title: "Time to Value",
      description: "Access no-code tools to customize AI agents on your own without reliance on external developers."
    },
    {
      icon: <ArrowUpDown className="w-6 h-6 text-gray-300" />,
      title: "Flexibility",
      description: "Select your preferred method for agent and model deployment and hosting. Seamlessly embed Donovan with your existing applications"
    },
    {
      icon: <Search className="w-6 h-6 text-gray-300" />,
      title: "Traceability",
      description: "Transparent detailed reasoning helps users understand the steps and resources AI agents used to arrive at an answer."
    },
    {
      icon: <Users className="w-6 h-6 text-gray-300" />,
      title: "Model Agnostic",
      description: "Leverage your preferred cloud and model provider with Donovan. Select models that account for mission parameters like cost, speed,"
    }
  ];

  return (
    <div className="bg-black min-h-screen py-16 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-20">
          {/* Why Scale Label */}
          <div className="mb-8">
            <span className="text-gray-400 text-sm font-medium tracking-widest uppercase">
              WHY SCALE
            </span>
          </div>

          {/* Main Heading */}
          <h2 className="text-white text-5xl lg:text-6xl font-bold mb-8 leading-tight">
            Achieve AI Overmatch
          </h2>

          {/* Subtitle */}
          <div className="max-w-4xl mx-auto">
            <p className="text-gray-300 text-xl leading-relaxed">
              Our adversaries aren't waiting to field AI systems.
            </p>
            <p className="text-gray-300 text-xl leading-relaxed">
              Ensure decisive advantage with the most advanced, mission-ready AI capabilities the U.S. has in its toolkit.
            </p>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default WhyScaleSection;